# Commands for app

## Dependencies

- For create tsconfig file:

```bash
pnpm tsc --init
```

## Prisma

- For inicialize and create prisma files in project:

```
npx prisma init
```

- Automatically creates the database schema typing to be identified by the code:

```
npx prisma generate
```

```
pnpm i @prisma/client
```

- sync migrations in prisma:

```
npx prisma migrate dev
```

- open in browser a interface to see the database:

```
npx prisma studio
```

## Docker

- Create a new container for the project:

```
docker run --name gymPass-pg -e POSTGRESQL_USERNAME=rabbit -e POSTGRESQL_PASSWORD=docker -e POSTGRESQL_DATABASE=apiGymPass -p 5432:5432 bitnami/postgresql
```

or

- create docker-compose.yml and run command:

```
docker compose up -d
```

- Show all containers on the machine or just the one currently running:

```
docker ps -a
```

```
docker ps
```

- Start container or specifically container:

```
docker run
```

```
docker run container id or name
```

- Stop container or specifically container:

```
docker stop
```

```
docker stop container id or name
```

- Show logs in one or specifically container:

```
docker logs
```

```
docker container id or name
```

- Delete container with id or name:

```
docker rm id or name
```
