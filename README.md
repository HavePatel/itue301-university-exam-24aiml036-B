# SwiftParcel Courier Booking & Tracking

React + Vite client and Express + MongoDB/Mongoose API for the ITUE301 Set A practical.

## Run locally

1. Install Node.js and run MongoDB locally, or create a MongoDB Atlas database.
2. Copy `backend/.env.example` to `backend/.env`; set `MONGO_URI`, a long random `JWT_SECRET`, `PORT`, and `FRONTEND_ORIGIN` if the client uses another origin. Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL` if needed. Never commit either `.env` file.
3. In `backend`, run `npm install`, `npm run seed`, then `npm start`. The API listens on port 5000 by default.
4. In `frontend`, run `npm install` then `npm run dev`; open the URL Vite prints.
5. Create a customer in the UI. To test agent endpoints, create an account and change its `role` to `agent` in MongoDB Compass, then log in again.

## API

All routes are under `/api/v1`: `POST /auth/register`, `POST /auth/login`, `GET /hubs`, `PATCH /hubs/:id`, `POST /parcels`, `GET /parcels/my`, `PATCH /parcels/:id/cancel`, and `PATCH /parcels/:id/status`. Protected requests use `Authorization: Bearer <token>`. Booking charge is calculated server-side as `round((50 + 20 × weightKg) × (express ? 1.5 : 1))`.

**Richardson Maturity Model: Level 2.** The API exposes resource-oriented URLs and uses HTTP methods and status codes to express operations and outcomes. It does not provide hypermedia controls that would qualify it for Level 3.

## Task 2: lazy-load bundle evidence

`AgentPanel` is imported through `React.lazy` and rendered under `Suspense`; `npm run build` should emit it as a separate chunk. Record actual main bundle sizes from the pre-lazy and lazy builds below, and include screenshots of the build output and the DevTools Network panel with Slow 3G enabled in the submitted report.

| Build | Main JS bundle (gzip or raw; state which) |
|---|---:|
| Before lazy loading | 271.27 kB raw (85.85 kB gzip) |
| After lazy loading | 272.54 kB raw main (86.42 kB gzip); AgentPanel chunk 0.62 kB raw (0.35 kB gzip) |

Measured locally with Vite 8.4.2 using the current frontend source and only toggling the AgentPanel import between eager and lazy. The entry chunk shifts slightly due to chunking and bundler output; the lazy build emits an `AgentPanel-*.js` chunk separately.

## Task 5: cache measurements

`GET /api/v1/hubs` sets `X-Cache: MISS` when it queries MongoDB and `HIT` when it serves the in-process 60-second cache. An agent hub update invalidates the cached value. Collect six actual Postman timings and attach screenshots; do not treat the following blank cells as measured data.

| Request | 1 (ms) | 2 (ms) | 3 (ms) | Average (ms) |
|---|---:|---:|---:|---:|
| MISS | — | — | — | — |
| HIT | — | — | — | — |

The HIT average should be lower when the database query cost is meaningful, though timings depend on the local machine and MongoDB setup.

## Task 5: asynchronous notification

The parcel booking route emits `parcel-booked` after saving. The listener simulates a two-second SMS asynchronously, so the HTTP response completes without waiting for `[NOTIFY] done`. Capture terminal output showing the request logger line before that completion line.

## Task 5: scaling analysis

With three backend instances, each `node-cache` has different contents, so requests can see stale or inconsistent hub data. Replace it with a shared Redis cache and publish invalidations centrally. An in-process EventEmitter only reaches the instance that received the booking and loses events on process failure. Replace it with a durable broker or queue such as RabbitMQ, Kafka, or a managed queue, with workers consuming events. Shared infrastructure keeps the API instances stateless and lets any instance handle any request.

## Report checklist

Submit `[RollNo]_SetA_Report.pdf` with the requested UI, Postman, build/network, cache, console ordering, and MongoDB evidence. The README timing cells and pre-lazy measurement must be filled using measurements from your machine; no measurements or screenshots have been fabricated here.
