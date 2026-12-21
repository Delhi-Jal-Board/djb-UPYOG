# ==========================================
# BUILD STAGE
# ==========================================
FROM node:24-alpine AS build

RUN apk add --no-cache git

ARG WORK_DIR=.

WORKDIR /app

ENV NODE_OPTIONS="--max-old-space-size=3584"
ENV GENERATE_SOURCEMAP="false"
ENV YARN_NODE_LINKER="node-modules"
ENV YARN_NPM_MINIMAL_AGE_GATE="0"
ENV YARN_ENABLE_SCRIPTS="true"

COPY ${WORK_DIR}/ .

RUN node web/envs.js

WORKDIR /app/web

RUN corepack enable \
    && corepack prepare yarn@4.19.0 --activate \
    && node -v \
    && yarn -v

RUN yarn workspaces list

# Install dependencies AND build frontend
RUN yarn install --immutable \
    && yarn build

# Verify generated output
RUN echo "Checking build output..." \
    && ls -lah /app/web/ \
    && ls -lah /app/web/dist/ || true \
    && ls -lah /app/web/build/ || true


# ==========================================
# PRODUCTION STAGE
# ==========================================
FROM nginx:mainline-alpine AS production

ENV WORK_DIR=/var/web/digit-ui

RUN mkdir -p ${WORK_DIR}

# Change dist to build if Vite is configured with outDir: "build"
# COPY --from=build /app/web/dist/ ${WORK_DIR}/
COPY --from=build /app/web/build/ ${WORK_DIR}/


COPY --from=build /app/web/docker/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
