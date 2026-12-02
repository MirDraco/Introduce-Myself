FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY server.js ./
COPY public ./public

# root가 아닌 기본 사용자(node)로 실행
USER node

EXPOSE 5000

# npm을 거치지 않고 node로 바로 실행 (읽기 전용 파일 시스템에서 npm 로그 쓰기 실패 방지, 종료 신호 전달)
CMD ["node", "server.js"]
