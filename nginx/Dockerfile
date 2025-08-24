FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf

RUN mkdir -p /etc/nginx/sites-enabled

RUN mkdir -p /etc/nginx/sites-available

COPY sites-available/filter-bd /etc/nginx/sites-available/filter-bd

RUN ln -s /etc/nginx/sites-available/filter-bd /etc/nginx/sites-enabled

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]