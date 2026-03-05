import { createRouter, createWebHistory } from "vue-router";
import AppTop from "@/views/AppTop.vue";

const router = createRouter({
  // Javascrpit의 histroy 객체와 vue router 연동
  history: createWebHistory(import.meta.env.BASE_URL),
  // routes = 경로를 이용해서 컴포넌트를 실행하는 설정
  routes: [
    {
      path: "/", // 라우트의 경로(필수)
      name: "main", // 라우트의 이름(선택, 권장사항)
      component: AppTop, // 라우트의 컴포넌트(필수)
    },
    {
      path: "/member/list",
      name: "memberList",
      //동적으로 컴포넌트 호출, 요청하지 않으면 컴포넌트 읽지 않음
      component: () => import("../views/member/MemberList.vue"),
    },
    // router를 통한 데이터 전달 방식 =>
    // params : 경로에 데이터를 포함해서 전달             /member/detail/1234
    // query : 경로에 데이터를 붙여서 전달(QueryString)   /member/detail?id=1234
    {
      path: "/member/detail/:id", // params 방식
      name: "memberDetail",
      //동적으로 컴포넌트 호출, 요청하지 않으면 컴포넌트 읽지 않음
      component: () => import("@/views/member/MemberDetail.vue"),
    },
    {
      path: "/member/add",
      name: "memberAdd",
      //동적으로 컴포넌트 호출, 요청하지 않으면 컴포넌트 읽지 않음
      component: () => import("@/views/member/MemberAdd.vue"),
    },
  ],
});

export default router;
