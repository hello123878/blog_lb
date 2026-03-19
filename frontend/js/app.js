const { createApp } = Vue;
const API_BASE = window.location.origin;

const createEmptyArticle = () => ({
    id: null,
    title: '',
    summary: '',
    content: '',
    category_id: '',
    status: 'published'
});

const app = createApp({
    data() {
        return {
            currentPage: 'home',
            articles: [],
            categories: [],
            currentArticle: null,
            user: null,
            token: localStorage.getItem('token'),
            loginForm: {
                email: '',
                password: ''
            },
            registerForm: {
                username: '',
                email: '',
                password: '',
                nickname: ''
            },
            newArticle: createEmptyArticle(),
            myArticles: [],
            adminTab: 'articles'
        };
    },

    computed: {
        canManageArticles() {
            return this.user && (this.user.role === 'author' || this.user.role === 'admin');
        }
    },

    async mounted() {
        if (this.token) {
            await this.checkAuth();
        }

        await this.loadArticles();
        await this.loadCategories();
    },

    methods: {
        showPage(page, param = null) {
            if (page === 'admin' && !this.canManageArticles) {
                this.currentPage = 'home';
                alert('当前账号没有文章管理权限');
                return;
            }

            this.currentPage = page;

            if (page === 'home') {
                this.loadArticles();
            } else if (page === 'article' && param) {
                this.viewArticle(param);
            } else if (page === 'category' && param) {
                this.loadCategoryArticles(param);
            } else if (page === 'admin') {
                this.loadMyArticles();
            }
        },

        formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        },

        async apiRequest(url, options = {}) {
            const headers = {
                'Content-Type': 'application/json',
                ...options.headers
            };

            if (this.token) {
                headers.Authorization = `Bearer ${this.token}`;
            }

            try {
                const response = await fetch(`${API_BASE}${url}`, {
                    ...options,
                    headers
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || '请求失败');
                }

                return data;
            } catch (error) {
                console.error('API请求错误:', error);
                throw error;
            }
        },

        async loadArticles() {
            try {
                const response = await this.apiRequest('/api/articles');
                this.articles = response.data;
            } catch (error) {
                console.error('加载文章失败:', error);
                this.articles = [];
            }
        },

        async loadCategories() {
            try {
                const response = await this.apiRequest('/api/categories');
                this.categories = response.data;
            } catch (error) {
                console.error('加载分类失败:', error);
                this.categories = [
                    { id: 1, name: '人工智能', slug: 'ai' },
                    { id: 2, name: '前端开发', slug: 'frontend' },
                    { id: 3, name: '后端开发', slug: 'backend' }
                ];
            }
        },

        async viewArticle(articleId) {
            try {
                const response = await this.apiRequest(`/api/articles/${articleId}`);
                this.currentArticle = response.data;
                this.currentPage = 'article';
                window.scrollTo(0, 0);
            } catch (error) {
                console.error('加载文章失败:', error);
                alert('文章加载失败');
            }
        },

        async loadCategoryArticles(slug) {
            try {
                const category = this.categories.find((item) => item.slug === slug);
                if (category) {
                    const response = await this.apiRequest(`/api/articles?category=${category.id}`);
                    this.articles = response.data;
                    this.currentPage = 'home';
                }
            } catch (error) {
                console.error('加载分类文章失败:', error);
            }
        },

        async checkAuth() {
            try {
                const response = await this.apiRequest('/api/auth/me');
                this.user = response.data;
            } catch (error) {
                console.error('认证检查失败:', error);
                this.logout(false);
            }
        },

        async login() {
            try {
                const response = await this.apiRequest('/api/auth/login', {
                    method: 'POST',
                    body: JSON.stringify(this.loginForm)
                });

                this.token = response.data.token;
                this.user = response.data;
                localStorage.setItem('token', this.token);

                const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                if (modal) {
                    modal.hide();
                }

                this.loginForm = { email: '', password: '' };

                alert('登录成功！');
            } catch (error) {
                alert(`登录失败: ${error.message}`);
            }
        },

        async register() {
            try {
                const response = await this.apiRequest('/api/auth/register', {
                    method: 'POST',
                    body: JSON.stringify(this.registerForm)
                });

                this.token = response.data.token;
                this.user = {
                    userId: response.data.userId,
                    username: response.data.username,
                    email: response.data.email,
                    nickname: response.data.nickname,
                    role: response.data.role || 'author'
                };
                localStorage.setItem('token', this.token);

                const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
                if (modal) {
                    modal.hide();
                }

                this.registerForm = { username: '', email: '', password: '', nickname: '' };

                alert('注册成功！');
            } catch (error) {
                alert(`注册失败: ${error.message}`);
            }
        },

        logout(showMessage = true) {
            this.user = null;
            this.token = null;
            this.currentPage = 'home';
            this.myArticles = [];
            this.currentArticle = null;
            localStorage.removeItem('token');

            if (showMessage) {
                alert('已退出登录');
            }
        },

        async loadMyArticles() {
            try {
                const response = await this.apiRequest('/api/articles/my');
                this.myArticles = response.data;
            } catch (error) {
                console.error('加载我的文章失败:', error);
                this.myArticles = [];
            }
        },

        resetArticleForm() {
            this.newArticle = createEmptyArticle();
        },

        async publishArticle() {
            try {
                const isEditing = Boolean(this.newArticle.id);
                const articleId = this.newArticle.id;
                const payload = {
                    title: this.newArticle.title,
                    summary: this.newArticle.summary,
                    content: this.newArticle.content,
                    category_id: this.newArticle.category_id || null,
                    status: this.newArticle.status || 'published'
                };

                await this.apiRequest(isEditing ? `/api/articles/${articleId}` : '/api/articles', {
                    method: isEditing ? 'PUT' : 'POST',
                    body: JSON.stringify(payload)
                });

                alert(isEditing ? '文章更新成功！' : '文章发布成功！');
                this.resetArticleForm();
                await this.loadMyArticles();
                await this.loadArticles();
                this.adminTab = 'articles';
            } catch (error) {
                alert(`${this.newArticle.id ? '更新失败' : '发布失败'}: ${error.message}`);
            }
        },

        editArticle(article) {
            this.newArticle = {
                id: article.id,
                title: article.title,
                summary: article.summary || '',
                content: article.content,
                category_id: article.category_id || '',
                status: article.status || 'published'
            };
            this.adminTab = 'new';
        },

        async deleteArticle(articleId) {
            if (confirm('确定要删除这篇文章吗？')) {
                try {
                    await this.apiRequest(`/api/articles/${articleId}`, {
                        method: 'DELETE'
                    });
                    alert('文章删除成功！');
                    await this.loadMyArticles();
                    await this.loadArticles();
                } catch (error) {
                    alert(`删除失败: ${error.message}`);
                }
            }
        }
    }
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});

app.mount('#app');
