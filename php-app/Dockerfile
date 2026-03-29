FROM php:8.4-cli
RUN apt-get update && apt-get install -y libzip-dev zip git && docker-php-ext-install zip
WORKDIR /app
COPY . .
CMD ["php", "-S", "0.0.0.0:8000", "-t", "public"]