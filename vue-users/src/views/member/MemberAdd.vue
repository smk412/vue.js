<!-- views/member/MemberAdd.vue -->
<script setup>
import { RouterLink, useRouter } from "vue-router";

const router = useRouter();

import { reactive } from "vue";
import { useMemberStore } from "@/stores/member";
const memberStore = useMemberStore();

// const server = "https://jsonplaceholder.typicode.com";

// 회원정보
const member = reactive({
  // 필드명 :
  id: "",
  name: "",
  email: "",
  phone: "",
});
const addMember = async () => {
  // 기존 fetch 함수 대신 store의 action 함수를 호출
  let newId = await memberStore.createMember(member);

  // 2) 페이지 전환
  router.push({ name: "memberDetail", params: { id: newId } });
  // router.go(-1); // 뒤로가기
};
</script>
<template>
  <h1>회원 관리</h1>
  <p>
    <RouterLink v-bind:to="{ name: 'main' }">Top</RouterLink> >
    <RouterLink :to="{ path: '/member/list' }">회원 리스트</RouterLink> > 회원
    정보 추가
  </p>
  <h3>회원 정보 추가</h3>
  <div>
    <div><span>ID</span><input type="text" v-model="member.id" /></div>
    <div><span>이름</span><input type="text" v-model="member.name" /></div>
    <div><span>이메일</span><input type="email" v-model="member.email" /></div>
    <div><span>연락처</span><input type="text" v-model="member.phone" /></div>
    <button type="button" @click="addMember()">등록</button>
  </div>
</template>

<style>
span {
  font-weight: bold;
}
</style>
