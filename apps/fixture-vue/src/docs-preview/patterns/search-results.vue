<script setup lang="ts">
import { computed, ref } from 'vue';
import Button from '@unofficial-krds/vue/button';
import NativeSelect from '@unofficial-krds/vue/native-select';
import Pagination from '@unofficial-krds/vue/pagination';
import StructuredList from '@unofficial-krds/vue/structured-list';
import TextInput from '@unofficial-krds/vue/text-input';

const guides = [
  { id: 'move', title: '이사한 뒤 주소 바꾸기', category: 'living', date: '2026-12-21' },
  { id: 'parking', title: '거주자 주차 신청하기', category: 'living', date: '2026-12-14' },
  { id: 'waste', title: '큰 쓰레기 버리기', category: 'living', date: '2026-11-30' },
  { id: 'noise', title: '층간 소음 상담받기', category: 'living', date: '2026-11-09' },
  { id: 'library', title: '도서관 회원 가입하기', category: 'culture', date: '2026-12-18' },
  { id: 'gym', title: '체육관 이용 신청하기', category: 'culture', date: '2026-12-02' },
  { id: 'concert', title: '무료 공연 예약하기', category: 'culture', date: '2026-10-27' },
];
const categories = [
  { value: 'all', label: '전체' },
  { value: 'living', label: '생활' },
  { value: 'culture', label: '문화' },
];
const columns = [{ id: 'date', label: '등록일' }];
const pageSize = 3;

function findGuides(query: string, category: string) {
  return guides
    .filter(guide => guide.title.includes(query.trim()) && (category === 'all' || guide.category === category))
    .map(({ id, title, date }) => ({ id, title, metadata: { date } }));
}

const draft = ref('');
const query = ref('');
const category = ref('all');
const page = ref(1);
const found = computed(() => findGuides(query.value, category.value));
const pageCount = computed(() => Math.ceil(found.value.length / pageSize));
const shown = computed(() => found.value.slice((page.value - 1) * pageSize, page.value * pageSize));

function submit() {
  query.value = draft.value;
  page.value = 1;
}

function changeCategory(value: string) {
  category.value = value;
  page.value = 1;
}
</script>

<template>
  <div style="display: grid; gap: var(--krds-gap-7)">
    <form role="search" novalidate style="display: grid; gap: var(--krds-gap-7)" @submit.prevent="submit">
      <TextInput label="검색어" type="search" :value="draft" @value-change="draft = $event.value" />
      <div><Button type="submit">검색</Button></div>
    </form>
    <NativeSelect label="분야" :options="categories" :value="category" @value-change="changeCategory($event.value)" />
    <p role="status">
      {{ found.length ? `안내 ${found.length}건` : '찾는 안내가 없습니다. 검색어나 분야를 바꿔 보세요.' }}
    </p>
    <StructuredList :columns="columns" :items="shown" :highlight-terms="[query]" />
    <Pagination
      v-if="pageCount > 1"
      :page="page"
      :page-count="pageCount"
      :href-for-page="next => `#local-guides-${next}`"
      @page-change="page = $event.page"
    />
  </div>
</template>
