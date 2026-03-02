import { createRouter, createWebHistory } from 'vue-router'
import api from '@/api/axios'
import HomeView from '@/views/HomeView.vue'
import SignIn from '@/views/SignIn.vue'
import SignUp from '@/views/SignUp.vue'
import ShopView from '@/views/ProductView.vue'
import ProductDetail from '@/views/ProductDetail.vue'
import ProfileView from '@/views/ProfileView.vue'
import MessengerView from '@/views/ChatListView.vue'
import ProfileEdit from '@/views/ProfileEdit.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import CreatePost from '@/views/CreatePost.vue'
import PostDetail from '@/views/PostDetail.vue'
import SavePostAll from '@/views/SavePostAll.vue'
import ListMenuPost from '@/views/ListMenuPost.vue'
import ReportsAll from '@/views/ReportsAll.vue'
import ChatDetailView from '../views/ChatDetailView.vue'
import HomeAdmin from '@/views/admin/HomeAdmin.vue'
import EditPost from '@/views/EditPost.vue'
import PersonallyView from '@/views/PersonallyView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/home', name: 'home', component: HomeView },
        { path: '/', name: 'signin', component: SignIn },
        { path: '/signup', name: 'signup', component: SignUp },
        { path: '/shop', name: 'shop', component: ShopView },
        { path: '/product/detail/:id', name: 'detail', component: ProductDetail },
        { path: '/profile/:id', name: 'profile', component: ProfileView },
        { path: '/person/:id', name: 'person', component: PersonallyView },
        { path: '/profile/edit', name: 'profile-edit', component: ProfileEdit },
        { path: '/createpost', name: 'create-post', component: CreatePost },
        { path: '/edit-post/:id', component: EditPost },
        { path: '/posts/:id', name: 'post_detail', component: PostDetail },
        { path: '/savepost', name: 'save-post', component: SavePostAll },
        { path: '/reportpost', name: 'report-post', component: ReportsAll },
        { path: '/menu', name: 'menu', component: ListMenuPost },
        { path: '/messenger', name: 'messenger', component: MessengerView },
        { path: '/chat/:id', component: ChatDetailView },

        // Giao diện admin
         { path: '/admin', name: 'admin', component: HomeAdmin },
        { path: '/:catchAll(.*)', name: 'not-found', component: NotFoundView },
    ],
    scrollBehavior(to, from, savedPosition) {
        // Nếu bấm back/forward thì dùng vị trí cũ
        if (savedPosition) {
            return savedPosition
        }
        // Nếu vào route mới thì scroll về top
        return { top: 0 }
    }
})


router.beforeEach(async (to, from, next) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));


  // Nếu có user thì gọi API để kiểm tra lại trạng thái
  if (user && token) {
    try {
      const res = await api.get(`/users/${user.id}`);
      if (res.data?.active === true) {
        localStorage.clear();
        alert('Tài khoản đã bị khóa.');
        return next('/');
      }
    } catch (err) {
      console.error('Không thể kiểm tra trạng thái tài khoản:', err);
    }
  }

  next();
});

export default router
