FROM node:22

WORKDIR /Restraurent application

COPY package*.json ./

RUN npm install

COPY . .

CMD [ "npm","run","dev","--","--host" ]