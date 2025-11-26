import MistBreadcrumb from './src/breadcrumb.vue';

MistBreadcrumb.install = function (Vue) {
  Vue.component(MistBreadcrumb.name, MistBreadcrumb);
}

export default MistBreadcrumb;