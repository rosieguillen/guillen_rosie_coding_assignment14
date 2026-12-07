FROM node:22-alpine AS build
WORKDIR /guillen_rosie_final_site
ENV HUSKY=0
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY public ./public
COPY src ./src
COPY .storybook ./.storybook
COPY scripts ./scripts
COPY tsconfig.json .eslintrc.cjs ./
RUN npm run build:site

FROM nginx:stable-alpine AS production
WORKDIR /guillen_rosie_final_site
COPY --from=build /guillen_rosie_final_site/build ./
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 5575
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD wget -q -O /dev/null http://127.0.0.1:5575/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
