FROM mysql:lts

ENV MYSQL_ROOT_PASSWORD=root
ENV MYSQL_DATABASE=SistemaEscola

COPY schema.sql /docker-entrypoint-initdb.d/
