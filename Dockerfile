FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

#COPY index.html /usr/share/nginx/html/
#COPY styles.css /usr/share/nginx/html/
#COPY app.js /usr/share/nginx/html/
#COPY Photonics.jpg /usr/share/nginx/html/
#COPY Photonics1.jpg /usr/share/nginx/html/
#COPY experiments/* /usr/share/nginx/html/experiments/

COPY . /usr/share/nginx/html/

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]