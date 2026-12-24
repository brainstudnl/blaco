# Blaco

Brainstud's competition tracker, for any sport or game. It has two formats.

**Tournaments** are played two against two. You choose how the teams are made: new partners every round (an Americano), where the points your side scores count for you, or fixed teams that all play each other. Fixed teams are drawn by the app or picked by hand. A match shares a fixed number of points, goes to the first side that reaches a number, or takes any result. The app makes the schedule, takes the scores and keeps a ranking over all tournaments.

**Ladder** is the ladder competition: you challenge someone on the level above, and take their place when you win.

The app names no sport. A tournament is set to what it is played on (courts, tables, fields or boards), and the ladder to the number of points a match is played to.

## Setup

We're using [Bun](https://bun.sh) as our package manager, make sure it's installed on your machine.

Installing the packages for the application:

```bash
$ bun install
```

Copy the .env.example file and add you own database url.

```bash
cp .env.example .env
```

Before you start the server, make sure you've run the migrations:

```bash
$ bunx prisma migrate dev
```

Optionally add a set of example players:

```bash
$ bunx prisma db seed
```

Once migrated, run the development server:

```bash
$ bun dev
```

Open http://localhost:3000 with your browser to see the result.

## Testing

The schedule, standings and ladder rules live in `src/domain` and have unit tests:

```bash
$ bun test
```

## Contributing

Contibutions are welcome! If you want to add a cool feature or do some kind of improvement, feel free to open an [issue](https://github.com/brainstudnl/blaco/issues/new/choose) or [pull request](https://github.com/brainstudnl/blaco/compare)!
