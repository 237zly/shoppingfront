import { http } from '@/utils/http'
/**
 * 获取⾸⻚公告
 * @returns
 */
export const getIndexNotice = () => {
  return http({
    method: 'GET',
    url: '/notice/index',
  })
}
/**
 * 获取⾸⻚公告轮播图
 * @returns
 */
export const getNoticeSwiper = () => {
  return http({
    method: 'GET',
    url: '/notice/swiper',
  })
}
/**
 * 获取分⻚公告数据
 * @param data
 * @returns
 */
export const getNoticePage = (data) => {
  return http({
    method: 'POST',
    url: '/notice/page',
    data,
  })
}
/**
 * 获取公告详情
 * @param id
 * @returns
 */
export const getNoticeById = (id) => {
  return http({
    method: 'GET',
    url: '/notice/detail/' + id,
  })
}
