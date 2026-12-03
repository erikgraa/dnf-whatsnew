# dnf whatsnew: static site served by nginx on UBI 9, runs rootless on port 8080.
FROM registry.access.redhat.com/ubi9/nodejs-22-minimal AS build
ARG SITE_URL=http://localhost:8080
USER 0
WORKDIR /src
COPY . .
RUN node tools/validate.js \
 && SITE_URL="$SITE_URL" node tools/build-feeds.js \
 && rm -rf tools container .containerignore .dockerignore .gitignore Containerfile compose.yaml package.json

FROM registry.access.redhat.com/ubi9/nginx-124
ARG SITE_URL=http://localhost:8080
ARG VERSION=dev
LABEL org.opencontainers.image.title="dnf whatsnew" \
      org.opencontainers.image.description="What's new in each RHEL and OpenShift release, why it matters and how to enable it." \
      org.opencontainers.image.version="$VERSION" \
      org.opencontainers.image.licenses="MIT"
ENV BUILT_SITE_URL="$SITE_URL"
COPY --chown=1001:0 container/nginx-site.conf /opt/app-root/etc/nginx.default.d/whatsnew.conf
COPY --chown=1001:0 --chmod=0755 container/start.sh /usr/local/bin/start-whatsnew
COPY --from=build --chown=1001:0 /src/ /opt/app-root/src/
USER 1001
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD curl -fsS http://localhost:8080/healthz || exit 1
CMD ["/usr/local/bin/start-whatsnew"]
