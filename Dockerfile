FROM nginx:alpine

COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY index.html main.css /usr/share/nginx/html/
COPY js/ /usr/share/nginx/html/js/