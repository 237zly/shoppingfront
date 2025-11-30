<template>
  <view class="category">
    <navigator
      class="category-item"
      hover-class="none"
      :url="'/pages/search/searchResult?diskType=' + item.diskType"
      v-for="item in panType"
      :key="item.diskType"
    >
      <image class="icon" :src="item.img"></image>
      <text class="text">{{ item.title }}</text>
    </navigator>
  </view>
</template>
<script setup>
import { ref } from 'vue'
const panType = ref([
  {
    title: '百度⽹盘',
    diskType: 1,
    img: 'https://nd-static.bdstatic.com/m-static/wp-brand/favicon.ico',
  },
  {
    title: '阿⾥⽹盘',
    diskType: 2,
    img: 'https://img.alicdn.com/imgextra/i1/O1CN01JDQCi21Dc8EfbRwvF_!!6000000000236-73-tps-64-64.ico',
  },
  {
    title: '夸克⽹盘',
    diskType: 3,
    img: 'https://image.quark.cn/s/uae/g/3o/broccoli/resource/202304/c62b4840-e344-11ed-93c7-392f83c2aa26.png',
  },
  {
    title: '天翼⽹盘',
    diskType: 4,
    img: 'https://cloud.189.cn/web/logo.ico',
  },
])
</script>
<style lang="scss" scoped>
.category {
  margin: 20rpx 0 0;
  padding: 10rpx 0;
  flex-wrap: wrap;
  min-height: 280rpx;
  display: grid;
  /* ⽹格布局，两⾏两列 */
  grid-template-rows: auto auto; /* 定义两⾏ */
  grid-template-columns: auto auto; /* 定义两列 */
  gap: 10rpx;
  .category-item {
    width: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    box-sizing: border-box;
    background: #fff;
    .icon {
      width: 80rpx;
      height: 80rpx;
    }
    .text {
      font-size: 26rpx;
      color: #666;
    }
  }
}
</style>
