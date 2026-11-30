-- Para projetos existentes: execute no SQL Editor, sem recriar o catálogo.
alter table public.properties
  add column if not exists bairro text,
  add column if not exists endereco text,
  add column if not exists estado text;

comment on column public.properties.bairro is 'Bairro exibido no catálogo e no mapa.';
comment on column public.properties.endereco is 'Endereço público (rua e número). Deixe vazio para mostrar somente a região.';
comment on column public.properties.estado is 'Estado ou UF do imóvel, por exemplo GO.';

-- Confere a criação dos campos.
select column_name, data_type
from information_schema.columns
where table_schema = 'public' and table_name = 'properties'
  and column_name in ('bairro', 'endereco', 'estado');
