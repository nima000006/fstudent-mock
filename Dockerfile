ARG BUILD_IMAGE

FROM $BUILD_IMAGE

RUN mkdir /app

WORKDIR /app

COPY . .

# Install PM2 globally
RUN npm install -g pm2

EXPOSE 3000

ENTRYPOINT ["npm","run","start"]

# Start the application with PM2
#CMD ["pm2-runtime","start", "npm", "--", "start"] 