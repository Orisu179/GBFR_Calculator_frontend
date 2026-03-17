<script setup lang="ts">
import { ref } from "vue";
import viteLogo from "../assets/vite.svg";
import heroImg from "../assets/hero.png";
import vueLogo from "../assets/vue.svg";

const count = ref(0);
</script>

<template>
  <section
    class="flex flex-col gap-[25px] place-content-center place-items-center flex-grow max-lg:py-[32px] max-lg:px-[20px] max-lg:pb-[24px] max-lg:gap-[18px]"
  >
    <div class="relative mx-auto w-[170px]">
      <img :src="heroImg" class="w-[170px] relative z-0 mx-auto" width="170" height="179" alt="" />
      <img
        :src="vueLogo"
        class="absolute z-10 top-[34px] inset-x-0 mx-auto h-[28px]"
        style="
          transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg) scale(1.4);
        "
        alt="Vue logo"
      />
      <img
        :src="viteLogo"
        class="absolute z-0 top-[107px] inset-x-0 mx-auto h-[26px] w-auto"
        style="
          transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg) scale(0.8);
        "
        alt="Vite logo"
      />
    </div>
    <div>
      <h1>Get started</h1>
      <p>Edit <code>src/App.vue</code> and save to test <code>HMR</code></p>
    </div>
    <button
      class="font-mono inline-flex rounded text-[#08060d] dark:text-[#f3f4f6] text-[16px] py-[5px] px-[10px] text-[#aa3bff] dark:text-[#c084fc] bg-[rgba(170,59,255,0.1)] dark:bg-[rgba(192,132,252,0.15)] border-2 border-transparent transition-colors duration-300 mb-[24px] hover:border-[rgba(170,59,255,0.5)] dark:hover:border-[rgba(192,132,252,0.5)] focus-visible:outline-2 focus-visible:outline-[#aa3bff] dark:focus-visible:outline-[#c084fc] focus-visible:outline-offset-2"
      @click="count++"
    >
      Count is {{ count }}
    </button>
  </section>

  <div
    class="relative w-full before:content-[''] after:content-[''] before:absolute after:absolute before:-top-[4.5px] after:-top-[4.5px] before:border-[5px] after:border-[5px] before:border-transparent after:border-transparent before:left-0 after:right-0 before:border-l-[#e5e4e7] dark:before:border-l-[#2e303a] after:border-r-[#e5e4e7] dark:after:border-r-[#2e303a]"
  ></div>

  <section
    class="flex border-t border-[#e5e4e7] dark:border-[#2e303a] text-left max-lg:flex-col max-lg:text-center"
  >
    <div
      class="flex-1 p-[32px] max-lg:p-[24px_20px] border-r border-[#e5e4e7] dark:border-[#2e303a] max-lg:border-r-0 max-lg:border-b"
    >
      <svg
        class="mb-[16px] w-[22px] h-[22px] max-lg:mx-auto text-[#6b6375] dark:text-[#9ca3af]"
        role="presentation"
        aria-hidden="true"
      >
        <use href="/icons.svg#documentation-icon"></use>
      </svg>
      <h2>Documentation</h2>
      <p>Your questions, answered</p>
      <ul
        class="list-none p-0 flex gap-[8px] mt-[32px] max-lg:mt-[20px] max-lg:flex-wrap max-lg:justify-center"
      >
        <li class="max-lg:flex-[1_1_calc(50%-8px)]">
          <a
            href="https://vite.dev/"
            target="_blank"
            class="text-[#08060d] dark:text-[#f3f4f6] text-[16px] rounded-[6px] bg-[rgba(244,243,236,0.5)] dark:bg-[rgba(47,48,58,0.5)] flex py-[6px] px-[12px] items-center gap-[8px] no-underline transition-shadow duration-300 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.4),0_4px_6px_-2px_rgba(0,0,0,0.25)] max-lg:w-full max-lg:justify-center max-lg:box-border"
          >
            <img class="h-[18px]" :src="viteLogo" alt="" />
            Explore Vite
          </a>
        </li>
        <li class="max-lg:flex-[1_1_calc(50%-8px)]">
          <a
            href="https://vuejs.org/"
            target="_blank"
            class="text-[#08060d] dark:text-[#f3f4f6] text-[16px] rounded-[6px] bg-[rgba(244,243,236,0.5)] dark:bg-[rgba(47,48,58,0.5)] flex py-[6px] px-[12px] items-center gap-[8px] no-underline transition-shadow duration-300 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.4),0_4px_6px_-2px_rgba(0,0,0,0.25)] max-lg:w-full max-lg:justify-center max-lg:box-border"
          >
            <img class="h-[18px] w-[18px]" :src="vueLogo" alt="" />
            Learn more
          </a>
        </li>
      </ul>
    </div>
    <div class="flex-1 p-[32px] max-lg:p-[24px_20px]">
      <svg
        class="mb-[16px] w-[22px] h-[22px] max-lg:mx-auto text-[#6b6375] dark:text-[#9ca3af]"
        role="presentation"
        aria-hidden="true"
      >
        <use href="/icons.svg#social-icon"></use>
      </svg>
      <h2>Connect with us</h2>
      <p>Join the Vite community</p>
      <ul
        class="list-none p-0 flex gap-[8px] mt-[32px] max-lg:mt-[20px] max-lg:flex-wrap max-lg:justify-center"
      >
        <li class="max-lg:flex-[1_1_calc(50%-8px)]">
          <a
            href="https://github.com/vitejs/vite"
            target="_blank"
            class="text-[#08060d] dark:text-[#f3f4f6] text-[16px] rounded-[6px] bg-[rgba(244,243,236,0.5)] dark:bg-[rgba(47,48,58,0.5)] flex py-[6px] px-[12px] items-center gap-[8px] no-underline transition-shadow duration-300 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.4),0_4px_6px_-2px_rgba(0,0,0,0.25)] max-lg:w-full max-lg:justify-center max-lg:box-border group"
          >
            <svg
              class="h-[18px] w-[18px] dark:invert dark:brightness-200"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#github-icon"></use>
            </svg>
            GitHub
          </a>
        </li>
        <li class="max-lg:flex-[1_1_calc(50%-8px)]">
          <a
            href="https://chat.vite.dev/"
            target="_blank"
            class="text-[#08060d] dark:text-[#f3f4f6] text-[16px] rounded-[6px] bg-[rgba(244,243,236,0.5)] dark:bg-[rgba(47,48,58,0.5)] flex py-[6px] px-[12px] items-center gap-[8px] no-underline transition-shadow duration-300 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.4),0_4px_6px_-2px_rgba(0,0,0,0.25)] max-lg:w-full max-lg:justify-center max-lg:box-border group"
          >
            <svg
              class="h-[18px] w-[18px] dark:invert dark:brightness-200"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#discord-icon"></use>
            </svg>
            Discord
          </a>
        </li>
        <li class="max-lg:flex-[1_1_calc(50%-8px)]">
          <a
            href="https://x.com/vite_js"
            target="_blank"
            class="text-[#08060d] dark:text-[#f3f4f6] text-[16px] rounded-[6px] bg-[rgba(244,243,236,0.5)] dark:bg-[rgba(47,48,58,0.5)] flex py-[6px] px-[12px] items-center gap-[8px] no-underline transition-shadow duration-300 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.4),0_4px_6px_-2px_rgba(0,0,0,0.25)] max-lg:w-full max-lg:justify-center max-lg:box-border group"
          >
            <svg
              class="h-[18px] w-[18px] dark:invert dark:brightness-200"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#x-icon"></use>
            </svg>
            X.com
          </a>
        </li>
        <li class="max-lg:flex-[1_1_calc(50%-8px)]">
          <a
            href="https://bsky.app/profile/vite.dev"
            target="_blank"
            class="text-[#08060d] dark:text-[#f3f4f6] text-[16px] rounded-[6px] bg-[rgba(244,243,236,0.5)] dark:bg-[rgba(47,48,58,0.5)] flex py-[6px] px-[12px] items-center gap-[8px] no-underline transition-shadow duration-300 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.4),0_4px_6px_-2px_rgba(0,0,0,0.25)] max-lg:w-full max-lg:justify-center max-lg:box-border group"
          >
            <svg
              class="h-[18px] w-[18px] dark:invert dark:brightness-200"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#bluesky-icon"></use>
            </svg>
            Bluesky
          </a>
        </li>
      </ul>
    </div>
  </section>

  <div
    class="relative w-full before:content-[''] after:content-[''] before:absolute after:absolute before:-top-[4.5px] after:-top-[4.5px] before:border-[5px] after:border-[5px] before:border-transparent after:border-transparent before:left-0 after:right-0 before:border-l-[#e5e4e7] dark:before:border-l-[#2e303a] after:border-r-[#e5e4e7] dark:after:border-r-[#2e303a]"
  ></div>
  <section
    class="h-[88px] border-t border-[#e5e4e7] dark:border-[#2e303a] max-lg:h-[48px]"
  ></section>
</template>
