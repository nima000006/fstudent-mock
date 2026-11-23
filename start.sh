#!/bin/sh
ENV_MODE=$1
echo $ENV_MODE 
source $ENV_MODE
npm start -p 80
