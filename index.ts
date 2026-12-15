import { Elysia } from "elysia";

const app = new Elysia()
    // 定义路由, 当访问根路径时, 执行印上下文
    .get("/", () => {
        return 尼古拉悄悄();
    })
    .listen(3000);

console.log(
    `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

const 尼古拉悄悄 = () => {
    return "你好, 我是尼古拉悄悄!!!";
};
