-- =====================================================================
-- Plateforme web de livraison de projets pour agence digitale (Vorona)
-- Schéma PostgreSQL v2, déduit du cahier des charges (F1 à F11)
-- Convention : toutes les dates et heures sont stockées en UTC (F3.2)
--              et affichées en heure de Madagascar par l'application.
-- Les noms d'objets sont sans accent, sans espace, en minuscules.
-- =====================================================================
npx tsx src/scripts/creer-admin.ts admin@mail.com MonMotDePasse123

CREATE DATABASE  projet_soutenance;
-- ---------- Types énumérés (listes courtes et fixes) ----------
CREATE TYPE role_projet         AS ENUM ('MAQUETTES','FRONTEND','BACKEND','RESPONSABLE');      -- F1.7
CREATE TYPE etat_projet         AS ENUM ('PAS_COMMENCE','EN_COURS','PRET_A_TESTER','TERMINE'); -- F1.8
CREATE TYPE statut_tache        AS ENUM ('A_FAIRE','EN_COURS','TERMINE');
CREATE TYPE statut_commentaire  AS ENUM ('A_TRAITER','TRAITE');                                -- F2.4
CREATE TYPE decision_validation AS ENUM ('VALIDEE','CORRECTIONS_DEMANDEES');                   -- F3.2, F4.7
CREATE TYPE resultat_test       AS ENUM ('OK','PROBLEME');                                     -- F4.3
CREATE TYPE type_facture        AS ENUM ('SOLDE','COMPLEMENTAIRE');                            -- F5.7, F5.8
CREATE TYPE statut_paiement     AS ENUM ('EN_ATTENTE','PAYE','ECHOUE','EXPIRE','ANNULE');     -- F6.3, F6.7
CREATE TYPE statut_demande      AS ENUM ('SOUMISE','CHIFFREE','ACCEPTEE','REFUSEE');           -- F9.6
CREATE TYPE type_import         AS ENUM ('TACHES','DEVIS');                                    -- F1.10, F5.1

-- ---------- 1. Références ----------
CREATE TABLE role (
  id    SMALLINT    PRIMARY KEY,
  code  VARCHAR(20) NOT NULL UNIQUE,            -- ADMIN, CLIENT, EQUIPE : le code teste ce champ
  nom   VARCHAR(50) NOT NULL
);
INSERT INTO role (id, code, nom) VALUES
  (1,'ADMIN','Administrateur'), (2,'CLIENT','Client'), (3,'EQUIPE','Équipe');

CREATE TABLE service (
  id   SMALLSERIAL PRIMARY KEY,
  nom  VARCHAR(100) NOT NULL UNIQUE             -- Refonte site web, Site vitrine, Branding et logo
);

CREATE TABLE groupe_equipe (
  id             BIGSERIAL PRIMARY KEY,
  numero_groupe  VARCHAR(20)  NOT NULL UNIQUE,
  nom            VARCHAR(100) NOT NULL
);

-- ---------- 2. Comptes (F1) : une seule table pour tout le monde ----------
CREATE TABLE utilisateur (
  id                  BIGSERIAL PRIMARY KEY,
  numero_utilisateur  VARCHAR(20)  NOT NULL UNIQUE,      -- UTL001
  nom                 VARCHAR(80)  NOT NULL,
  prenom              VARCHAR(80)  NOT NULL,
  email               VARCHAR(255) NOT NULL UNIQUE,
  telephone           VARCHAR(30),
  mot_de_passe_hash   VARCHAR(255),                      -- haché ; vide avant activation (F1.16)
  id_role             SMALLINT     NOT NULL REFERENCES role(id),
  id_groupe           BIGINT       REFERENCES groupe_equipe(id),   -- seulement pour l'équipe
  actif               BOOLEAN      NOT NULL DEFAULT FALSE,
  cree_le             TIMESTAMPTZ  NOT NULL DEFAULT now()
);
-- Un seul administrateur (id_role = 1)
CREATE UNIQUE INDEX un_seul_admin ON utilisateur (id_role) WHERE id_role = 1;

CREATE TABLE invitation (                                  -- F1.1 (client) et F1.16 (activation équipe)
  id              BIGSERIAL PRIMARY KEY,
  email           VARCHAR(255) NOT NULL,
  id_role         SMALLINT     NOT NULL REFERENCES role(id),   -- fixé par l'administrateur, jamais par la personne
  id_utilisateur  BIGINT       REFERENCES utilisateur(id),     -- compte équipe déjà créé ; vide pour un client
  jeton_hash      VARCHAR(255) NOT NULL UNIQUE,
  expire_le       TIMESTAMPTZ  NOT NULL,
  utilisee_le     TIMESTAMPTZ,                                  -- usage unique
  cree_par        BIGINT       NOT NULL REFERENCES utilisateur(id),
  cree_le         TIMESTAMPTZ  NOT NULL DEFAULT now(),
  CHECK (id_role <> 1)                                         -- pas d'invitation pour l'administrateur
);

CREATE TABLE reinitialisation_mot_de_passe (                -- F1.5 (conseillée)
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  id_utilisateur  BIGINT      NOT NULL REFERENCES utilisateur(id) ON DELETE CASCADE,
  code_hash       CHAR(64)    NOT NULL UNIQUE,
  expire_le       TIMESTAMPTZ NOT NULL,
  utilise_le      TIMESTAMPTZ,
  cree_le         TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (expire_le > cree_le)
);
CREATE INDEX idx_reinit_utilisateur ON reinitialisation_mot_de_passe (id_utilisateur, cree_le);
CREATE INDEX idx_reinit_expiration ON reinitialisation_mot_de_passe (expire_le);

-- ---------- 3. Projets, équipe, étapes, tâches (F1) ----------
CREATE TABLE projet (
  id              BIGSERIAL PRIMARY KEY,
  numero_projet   VARCHAR(20)  NOT NULL UNIQUE,
  nom_projet      VARCHAR(150) NOT NULL,
  id_service      SMALLINT     NOT NULL REFERENCES service(id),
  id_client       BIGINT       NOT NULL REFERENCES utilisateur(id),
  date_debut      DATE,                                  -- vide tant que l'acompte n'est pas reçu
  date_fin        DATE         NOT NULL,                 -- l'échéance
  lien_preprod    VARCHAR(500),                          -- F4.1
  preprod_maj_le  TIMESTAMPTZ,                           -- F4.1
  etat            etat_projet  NOT NULL DEFAULT 'PAS_COMMENCE',
  marque_pret_le  TIMESTAMPTZ,                           -- F7.1
  cree_le         TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE affectation (                                 -- N:N projet <-> membre de l'équipe (F1.7)
  id_projet       BIGINT      NOT NULL REFERENCES projet(id) ON DELETE CASCADE,
  id_utilisateur  BIGINT      NOT NULL REFERENCES utilisateur(id),
  role_projet     role_projet NOT NULL,
  PRIMARY KEY (id_projet, id_utilisateur)
);

CREATE TABLE etape (                                       -- Écoute, Conception, Déploiement (F1.9)
  id         BIGSERIAL PRIMARY KEY,
  id_projet  BIGINT      NOT NULL REFERENCES projet(id) ON DELETE CASCADE,
  nom        VARCHAR(50) NOT NULL,
  ordre      SMALLINT    NOT NULL,
  UNIQUE (id_projet, ordre),
  UNIQUE (id_projet, id)                                 -- sert à la clé étrangère composite de tache
);

CREATE TABLE tache (                                       -- F1.10 à F1.14
  id                  BIGSERIAL PRIMARY KEY,
  id_projet           BIGINT       NOT NULL REFERENCES projet(id) ON DELETE CASCADE,
  identifiant_import  VARCHAR(30)  NOT NULL,             -- ex. T-001, unique DANS un projet seulement
  id_etape            BIGINT       NOT NULL,
  libelle             VARCHAR(255) NOT NULL,
  id_responsable      BIGINT,                            -- doit être membre de ce projet
  statut              statut_tache NOT NULL DEFAULT 'A_FAIRE',
  visible_client      BOOLEAN      NOT NULL DEFAULT FALSE,
  archivee            BOOLEAN      NOT NULL DEFAULT FALSE,   -- absente du fichier : archivée, pas supprimée (F1.12)
  maj_le              TIMESTAMPTZ  NOT NULL DEFAULT now(),
  UNIQUE (id_projet, identifiant_import),
  FOREIGN KEY (id_projet, id_etape)       REFERENCES etape(id_projet, id),
  FOREIGN KEY (id_projet, id_responsable) REFERENCES affectation(id_projet, id_utilisateur)
);

CREATE TABLE import_fichier (                              -- F1.10, F1.11, F5.1
  id               BIGSERIAL PRIMARY KEY,
  id_projet        BIGINT REFERENCES projet(id),         -- vide pour un devis qui crée le projet
  type             type_import  NOT NULL,
  nom_fichier      VARCHAR(255) NOT NULL,
  id_auteur        BIGINT       NOT NULL REFERENCES utilisateur(id),
  nb_creees        INT NOT NULL DEFAULT 0,
  nb_mises_a_jour  INT NOT NULL DEFAULT 0,
  nb_archivees     INT NOT NULL DEFAULT 0,
  nb_erreurs       INT NOT NULL DEFAULT 0,
  importe_le       TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- ---------- 4. Maquettes, versions, commentaires (F2) ----------
CREATE TABLE maquette (
  id         BIGSERIAL PRIMARY KEY,
  id_projet  BIGINT       NOT NULL REFERENCES projet(id) ON DELETE CASCADE,
  titre      VARCHAR(150) NOT NULL,
  cree_par   BIGINT       NOT NULL REFERENCES utilisateur(id),
  cree_le    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE version_maquette (
  id              BIGSERIAL PRIMARY KEY,
  id_maquette     BIGINT       NOT NULL REFERENCES maquette(id) ON DELETE CASCADE,
  numero          SMALLINT     NOT NULL,                  -- V1, V2, V3
  chemin_fichier  VARCHAR(500) NOT NULL,
  type_mime       VARCHAR(20)  NOT NULL CHECK (type_mime IN ('image/png','image/jpeg')),   -- F2.1
  taille_octets   INT          NOT NULL,
  publiee_le      TIMESTAMPTZ  NOT NULL DEFAULT now(),
  UNIQUE (id_maquette, numero)
);

CREATE TABLE commentaire (                                 -- pastilles épinglées (F2.2 à F2.5)
  id          BIGSERIAL PRIMARY KEY,
  id_version  BIGINT       NOT NULL REFERENCES version_maquette(id) ON DELETE CASCADE,
  numero      SMALLINT     NOT NULL,                      -- numéro de la pastille
  id_auteur   BIGINT       NOT NULL REFERENCES utilisateur(id),
  pos_x_pct   NUMERIC(5,2) NOT NULL CHECK (pos_x_pct BETWEEN 0 AND 100),   -- position en % de l'image
  pos_y_pct   NUMERIC(5,2) NOT NULL CHECK (pos_y_pct BETWEEN 0 AND 100),
  texte       TEXT         NOT NULL,
  statut      statut_commentaire NOT NULL DEFAULT 'A_TRAITER',
  cree_le     TIMESTAMPTZ  NOT NULL DEFAULT now(),
  traite_le   TIMESTAMPTZ,
  traite_par  BIGINT       REFERENCES utilisateur(id),
  UNIQUE (id_version, numero)
);

-- ---------- 5. Validations (F3) : jamais modifiables ----------
CREATE TABLE validation (
  id                   BIGSERIAL PRIMARY KEY,
  id_version_maquette  BIGINT REFERENCES version_maquette(id),   -- validation d'une maquette (F3.1)
  id_projet            BIGINT REFERENCES projet(id),             -- ou validation du projet (F3.7)
  id_auteur            BIGINT              NOT NULL REFERENCES utilisateur(id),
  decision             decision_validation NOT NULL,
  valide_le            TIMESTAMPTZ         NOT NULL DEFAULT now(),
  CHECK ( (id_version_maquette IS NOT NULL)::int + (id_projet IS NOT NULL)::int = 1 )   -- exactement un objet
);

-- ---------- 6. Recette (F4) ----------
CREATE TABLE scenario (
  id                BIGSERIAL PRIMARY KEY,
  id_projet         BIGINT       NOT NULL REFERENCES projet(id) ON DELETE CASCADE,
  titre             VARCHAR(150) NOT NULL,
  action_a_faire    TEXT         NOT NULL,
  resultat_attendu  TEXT         NOT NULL,
  ordre             SMALLINT     NOT NULL DEFAULT 0
);

CREATE TABLE resultat_scenario (                           -- historique : le résultat actuel est la dernière ligne
  id            BIGSERIAL PRIMARY KEY,
  id_scenario   BIGINT        NOT NULL REFERENCES scenario(id) ON DELETE CASCADE,
  resultat      resultat_test NOT NULL,
  commentaire   TEXT,                                      -- obligatoire si PROBLEME (F4.4)
  id_auteur     BIGINT        NOT NULL REFERENCES utilisateur(id),
  repondu_le    TIMESTAMPTZ   NOT NULL DEFAULT now(),
  corrige_le    TIMESTAMPTZ,                               -- marqué corrigé par l'équipe (F4.5)
  corrige_par   BIGINT        REFERENCES utilisateur(id),
  CHECK (resultat = 'OK' OR commentaire IS NOT NULL)
);

-- ---------- 7. Devis, modifications, factures (F5, F9) ----------
CREATE TABLE devis (
  id               BIGSERIAL PRIMARY KEY,
  numero           VARCHAR(30)   NOT NULL UNIQUE,
  id_projet        BIGINT        NOT NULL UNIQUE REFERENCES projet(id),     -- 1 devis <-> 1 projet
  montant_total    NUMERIC(14,0) NOT NULL CHECK (montant_total > 0),        -- en ariary
  taux_acompte     NUMERIC(5,2)  NOT NULL CHECK (taux_acompte BETWEEN 30 AND 50),   -- F5.3
  montant_acompte  NUMERIC(14,0) GENERATED ALWAYS AS (round(montant_total * taux_acompte / 100)) STORED,
  montant_solde    NUMERIC(14,0) GENERATED ALWAYS AS (montant_total - round(montant_total * taux_acompte / 100)) STORED,
  echeance         DATE          NOT NULL,
  id_import        BIGINT        REFERENCES import_fichier(id),
  cree_par         BIGINT        NOT NULL REFERENCES utilisateur(id),
  cree_le          TIMESTAMPTZ   NOT NULL DEFAULT now()
);

CREATE TABLE demande_modification (                        -- ce que le client écrit (F9.1)
  id           BIGSERIAL PRIMARY KEY,
  id_projet    BIGINT         NOT NULL REFERENCES projet(id),
  id_auteur    BIGINT         NOT NULL REFERENCES utilisateur(id),
  description  TEXT           NOT NULL,
  statut       statut_demande NOT NULL DEFAULT 'SOUMISE',
  soumise_le   TIMESTAMPTZ    NOT NULL DEFAULT now()
);

CREATE TABLE chiffrage (                                   -- ce que l'administrateur répond (F9.2) : 1 demande <-> 1 chiffrage
  id            BIGSERIAL PRIMARY KEY,
  id_demande    BIGINT        NOT NULL UNIQUE REFERENCES demande_modification(id),
  cout          NUMERIC(14,0) NOT NULL CHECK (cout >= 0),
  delai_jours   SMALLINT      NOT NULL CHECK (delai_jours >= 0),
  chiffre_par   BIGINT        NOT NULL REFERENCES utilisateur(id),
  chiffre_le    TIMESTAMPTZ   NOT NULL DEFAULT now(),
  decision      VARCHAR(10)   CHECK (decision IN ('ACCEPTEE','REFUSEE')),   -- décision du client (F9.3)
  decide_le     TIMESTAMPTZ
);

CREATE TABLE facture (                                     -- solde (F5.7) et complémentaire (F5.8)
  id                       BIGSERIAL PRIMARY KEY,
  numero                   VARCHAR(30)   NOT NULL UNIQUE,
  id_projet                BIGINT        NOT NULL REFERENCES projet(id),
  type                     type_facture  NOT NULL,
  id_demande_modification  BIGINT        REFERENCES demande_modification(id),
  montant                  NUMERIC(14,0) NOT NULL CHECK (montant > 0),
  emise_le                 TIMESTAMPTZ   NOT NULL DEFAULT now(),
  chemin_pdf               VARCHAR(500),
  CHECK ( type <> 'COMPLEMENTAIRE' OR id_demande_modification IS NOT NULL )
);

-- ---------- 8. Paiements (F6) ----------
CREATE TABLE mode_paiement (
  id    SMALLINT    PRIMARY KEY,
  code  VARCHAR(20) NOT NULL UNIQUE,
  nom   VARCHAR(50) NOT NULL
);
INSERT INTO mode_paiement (id, code, nom) VALUES
  (1,'ESPECES','Espèces'), (2,'AUTRE','Autre'), (3,'MVOLA','Mvola'),
  (4,'ORANGE_MONEY','Orange Money'), (5,'CARTE','Carte bancaire');

CREATE TABLE type_paiement (
  id    SMALLINT    PRIMARY KEY,
  code  VARCHAR(20) NOT NULL UNIQUE,
  nom   VARCHAR(50) NOT NULL
);
INSERT INTO type_paiement (id, code, nom) VALUES
  (1,'ACOMPTE','Acompte'), (2,'SOLDE','Solde'), (3,'COMPLEMENT','Complément');

CREATE TABLE paiement (                                    -- un paiement enregistré ne se modifie pas (sauf annulation)
  id                BIGSERIAL PRIMARY KEY,
  id_projet         BIGINT          NOT NULL REFERENCES projet(id),
  id_facture        BIGINT          REFERENCES facture(id),        -- vide pour l'acompte (reçu seulement)
  id_mode_paiement  SMALLINT        NOT NULL REFERENCES mode_paiement(id),
  id_type_paiement  SMALLINT        NOT NULL REFERENCES type_paiement(id),
  montant           NUMERIC(14,0)   NOT NULL CHECK (montant > 0),
  statut            statut_paiement NOT NULL DEFAULT 'EN_ATTENTE',
  encaisse_par      BIGINT          REFERENCES utilisateur(id),    -- acompte hors plateforme (F6.1)
  paye_le           TIMESTAMPTZ,
  cree_le           TIMESTAMPTZ     NOT NULL DEFAULT now(),
  annule_motif      TEXT,
  annule_le         TIMESTAMPTZ,
  annule_par        BIGINT          REFERENCES utilisateur(id),
  CHECK ( id_type_paiement <> 1 OR id_facture IS NULL ),           -- 1 = ACOMPTE : pas de facture
  CHECK ( statut <> 'ANNULE' OR annule_motif IS NOT NULL )
);
-- Un seul acompte payé par projet
CREATE UNIQUE INDEX un_acompte_paye ON paiement (id_projet) WHERE id_type_paiement = 1 AND statut = 'PAYE';

CREATE TABLE transaction_paiement (                        -- tentatives auprès du service de paiement (F6.8)
  id           BIGSERIAL PRIMARY KEY,
  id_paiement  BIGINT        NOT NULL REFERENCES paiement(id),
  reference    VARCHAR(100)  UNIQUE,                        -- numéro donné par le service : évite le double traitement
  montant      NUMERIC(14,0) NOT NULL CHECK (montant > 0),
  statut       VARCHAR(30)   NOT NULL,
  message      TEXT,
  cree_le      TIMESTAMPTZ   NOT NULL DEFAULT now()
);

CREATE TABLE recu (                                        -- F5.6 : 1 paiement <-> 1 reçu
  id           BIGSERIAL PRIMARY KEY,
  numero       VARCHAR(30)  NOT NULL UNIQUE,
  id_paiement  BIGINT       NOT NULL UNIQUE REFERENCES paiement(id),
  emis_le      TIMESTAMPTZ  NOT NULL DEFAULT now(),
  chemin_pdf   VARCHAR(500)
);

-- ---------- 9. Rendez-vous (F7, F8) ----------
CREATE TABLE mode_rendez_vous (
  id    SMALLINT    PRIMARY KEY,
  code  VARCHAR(20) NOT NULL UNIQUE,                       -- AGENCE, VISIO
  nom   VARCHAR(50) NOT NULL
);
INSERT INTO mode_rendez_vous (id, code, nom) VALUES
  (1,'AGENCE','À l''agence'), (2,'VISIO','En visio');

CREATE TABLE rendez_vous (
  id         BIGSERIAL PRIMARY KEY,
  id_projet  BIGINT      NOT NULL REFERENCES projet(id) ON DELETE CASCADE,
  id_mode    SMALLINT    NOT NULL REFERENCES mode_rendez_vous(id),
  lien       VARCHAR(500),                                 -- lien de visio, vide à l'agence
  debut      TIMESTAMPTZ NOT NULL,
  annule     BOOLEAN     NOT NULL DEFAULT FALSE,
  cree_par   BIGINT      NOT NULL REFERENCES utilisateur(id),
  cree_le    TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Un seul rendez-vous actif par projet
CREATE UNIQUE INDEX un_rdv_actif ON rendez_vous (id_projet) WHERE annule = FALSE;

-- ---------- 10. Journal et notifications (F10, F11) ----------
CREATE TABLE type_action (
  id   BIGSERIAL PRIMARY KEY,
  nom  VARCHAR(100) NOT NULL UNIQUE
);
INSERT INTO type_action (nom) VALUES
  ('Maquette ajoutée'), ('Commentaire posé'), ('Commentaire traité'), ('Validation'),
  ('Paiement enregistré'), ('Demande de modification'), ('Étape franchie');   -- F10.1

CREATE TABLE activite (                                    -- journal : non modifiable (F10.5)
  id              BIGSERIAL PRIMARY KEY,
  id_projet       BIGINT       NOT NULL REFERENCES projet(id),
  id_auteur       BIGINT       REFERENCES utilisateur(id),     -- vide = « Système » (F10.4)
  id_type_action  BIGINT       NOT NULL REFERENCES type_action(id),
  objet_type      VARCHAR(50)  NOT NULL,                       -- type + identifiant, sans clé étrangère :
  objet_id        BIGINT,                                      -- le journal survit à ce qu'il décrit
  description     TEXT,
  cree_le         TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE notification (                                -- F11
  id               BIGSERIAL PRIMARY KEY,
  id_destinataire  BIGINT       NOT NULL REFERENCES utilisateur(id),
  id_projet        BIGINT       REFERENCES projet(id),
  type             VARCHAR(50)  NOT NULL,
  message          TEXT         NOT NULL,
  lien             VARCHAR(500),
  lue              BOOLEAN      NOT NULL DEFAULT FALSE,
  cree_le          TIMESTAMPTZ  NOT NULL DEFAULT now()
);


-- ---------- 11. Index utiles ----------
CREATE INDEX idx_projet_client        ON projet (id_client);
CREATE INDEX idx_tache_projet_etape   ON tache (id_projet, id_etape);
CREATE INDEX idx_commentaire_version  ON commentaire (id_version, statut);
CREATE INDEX idx_validation_projet    ON validation (id_projet);
CREATE INDEX idx_paiement_projet      ON paiement (id_projet, statut);
CREATE INDEX idx_activite_projet      ON activite (id_projet, cree_le DESC);
CREATE INDEX idx_notification_dest    ON notification (id_destinataire, lue);
CREATE INDEX idx_reinit_expiration    ON reinitialisation_mot_de_passe (expire_le);

-- ---------- 12. Lignes non modifiables (F3.3, F10.5) ----------
CREATE FUNCTION interdire_modification() RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'La table % est en lecture seule : aucune modification ni suppression', TG_TABLE_NAME;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER validation_figee BEFORE UPDATE OR DELETE ON validation
  FOR EACH ROW EXECUTE FUNCTION interdire_modification();
CREATE TRIGGER activite_figee   BEFORE UPDATE OR DELETE ON activite
  FOR EACH ROW EXECUTE FUNCTION interdire_modification();