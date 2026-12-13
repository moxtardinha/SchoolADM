FROM mysql:lts


COPY schema.sql /docker-entrypoint-initdb.d/
