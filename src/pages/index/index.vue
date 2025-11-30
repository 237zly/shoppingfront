<template>
  <view class="index">
    <CustomNavbar />
    <Notice :noticeList="indexData.notice" />
    <Swiper :swiperList="indexData.swiper" />
    <Panel />
  </view>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { getIndexNotice, getNoticeSwiper } from '@/service/notice'
import CustomNavbar from './components/CustomNavbar.vue'
import Notice from './components/Notice.vue'
import Swiper from './components/Swiper.vue'
import Panel from './components/Panel.vue'
/**
 * 定义⾸⻚数据对象，包含了公告数组和轮播图数组
 */
const indexData = ref({
  notice: [],
  swiper: [],
})
/**
 * 调⽤后端接⼝，获取⾸⻚公告数据
 */
const getIndexNoticeFunction = async () => {
  const res = await getIndexNotice()
  if (res.code === 0) {
    indexData.value.notice = res.data
  }
}
/**
 * 获取轮播图的函数
 */
const getSwiperFunction = async () => {
  const res = await getNoticeSwiper()
  if (res.code === 0) {
    indexData.value.swiper = res.data
  }
}
/**
 * ⻚⾯加载时调⽤，获取数据
 */
onMounted(() => {
  getIndexNoticeFunction()
  getSwiperFunction()
})
</script>
