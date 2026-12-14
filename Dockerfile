FROM node

ENV MONGO_DB_USERNAME=admin 
ENV MONGO_DB_PWD=admin_password

RUN mkdir -p shwe/nodeapp

COPY . /shwe/nodeapp

CMD ["node","/shwe/nodeapp/server.js"]