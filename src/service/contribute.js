import { http } from '@/utils/http'
/**
 * 获取标签列表
 * @returns
 */
export const getTagsList = () => {
  return http({
    method: 'GET',
    url: '/tag/list',
  })
}
/**
 * 获取⽹盘分类
 * @returns
 */
export const getCategoryList = () => {
  return http({
    method: 'GET',
    url: '/category/list',
  })
}
/**
 * 提交表单数据
 * @param data
 * @returns
 */
export const contributeResource = (data) => {
  return http({
    method: 'POST',
    url: '/resource/publish',
    data,
  })
}
