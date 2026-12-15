-- Avis clients TAMUDA INJAD.
--
-- Un avis n'est public qu'après validation humaine : la colonne `status` porte
-- les quatre états demandés (pending / approved / rejected / flagged) et toutes
-- les lectures publiques filtrent sur 'approved'. Aucune donnée de santé n'est
-- stockée : le formulaire refuse les informations médicales, les numéros et les
-- adresses e-mail.
--
-- `submitter_hash` est un SHA-256 salé (adresse IP + sel serveur). L'IP brute
-- n'est jamais écrite en base ; le hash ne sert qu'à limiter les envois.

create table if not exists reviews (
  id text primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  lang text not null check (lang in ('fr', 'ar')),
  display_name text not null check (char_length(display_name) between 2 and 40),
  rating smallint not null check (rating between 1 and 5),
  comment text not null check (char_length(comment) between 40 and 1200),
  service text check (service is null or char_length(service) <= 80),
  show_name boolean not null default false,
  consent_publish boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'flagged')),
  moderation_note text check (moderation_note is null or char_length(moderation_note) <= 500),
  moderated_at timestamptz,
  submitter_hash text not null
);

create index if not exists reviews_status_created_idx on reviews (status, created_at desc);
create index if not exists reviews_submitter_idx on reviews (submitter_hash, created_at desc);
