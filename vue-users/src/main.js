import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate); // 플러그인 등록

const app = createApp(App);
app.use(pinia);
app.use(router);

// 전역 컴포넌트 (권장하지는 않음 | 제한이 없기 때문에, 역으로 제어하기가 어려움)
// app.component()

app.mount("#app");
