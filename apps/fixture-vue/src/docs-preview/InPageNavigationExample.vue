<script setup lang="ts">
import { ref } from 'vue';
import { InPageNavigation } from '@unofficial-krds/vue';

const activeId = ref('overview');
</script>

<template>
  <div class="preview-outline">
    <InPageNavigation
      title="이 페이지의 구성"
      narrow-mode="inline"
      :sections="[
        { id: 'overview', label: '신청 개요' },
        { id: 'requirements', label: '신청 조건' },
      ]"
      :active-id="activeId"
      @active-change="activeId = $event.id"
    />
    <article>
      <section id="overview" tabindex="-1" style="min-height: 400px">
        <h2>신청 개요</h2>
        <p>예제 신청 서비스의 개요입니다.</p>
      </section>
      <section id="requirements" tabindex="-1" style="min-height: 400px">
        <h2>신청 조건</h2>
        <p>거주 지역과 제출 서류를 확인하세요.</p>
      </section>
    </article>
  </div>
</template>
