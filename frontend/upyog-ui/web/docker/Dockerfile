# ==========================================
# BUILD STAGE
# ==========================================
FROM node:24-alpine AS build

RUN apk add --no-cache git

ARG WORK_DIR=.

WORKDIR /app

ENV NODE_OPTIONS="--max-old-space-size=3584"
ENV GENERATE_SOURCEMAP="false"

# Copy complete project including Yarn workspace packages
COPY ${WORK_DIR}/ .

# Generate environment configuration
RUN node web/envs.js

# Application directory
WORKDIR /app/web

# Enable exact Yarn version
RUN corepack enable \
    && corepack prepare yarn@4.19.0 --activate \
    && yarn --version

# Verify workspace discovery
RUN yarn workspaces list





RUN echo "========== BUILD ENVIRONMENT ==========" && \
    cat /etc/os-release && \
    echo "NODE VERSION:" && node -v && \
    echo "NODE PATH:" && which node && \
    echo "YARN VERSION:" && yarn -v && \
    echo "YARN PATH:" && which yarn && \
    echo "PACKAGE MANAGER:" && node -p "require('./package.json').packageManager" && \
    echo "NODE ENGINE:" && node -p "require('./package.json').engines.node"

RUN yarn install --immutable --inline-builds





# Install dependencies and build
#RUN yarn install --immutable \
#    && yarn build


# ==========================================
# PRODUCTION STAGE
# ==========================================
FROM nginx:mainline-alpine AS production

ENV WORK_DIR=/var/web/digit-ui

RUN mkdir -p ${WORK_DIR}

# Copy production build
COPY --from=build /app/web/build/ ${WORK_DIR}/

# Copy Nginx configuration
COPY --from=build /app/web/docker/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
