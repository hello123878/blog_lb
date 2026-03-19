const { createApp } = Vue;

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
            newArticle: {
                title: '',
                summary: '',
                content: '',
                category_id: ''
            },
            myArticles: [],
            adminTab: 'articles'
        }
    },

    async mounted() {
        // 检查用户登录状态
        if (this.token) {
            await this.checkAuth();
        }

        // 加载初始数据
        await this.loadArticles();
        await this.loadCategories();
    },

    methods: {
        // 页面导航
        showPage(page, param = null) {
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

        // 格式化日期
        formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        },

        // API基础请求
        async apiRequest(url, options = {}) {
            const headers = {
                'Content-Type': 'application/json',
                ...options.headers
            };

            if (this.token) {
                headers['Authorization'] = `Bearer ${this.token}`;
            }

            try {
                const response = await fetch(`http://localhost:3000${url}`, {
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

        // 加载文章列表
        async loadArticles() {
            try {
                const response = await this.apiRequest('/api/articles');
                this.articles = response.data;
            } catch (error) {
                console.error('加载文章失败:', error);
                this.articles = [];
            }
        },

        // 加载分类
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

        // 查看文章详情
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

        // 加载分类文章
        async loadCategoryArticles(slug) {
            try {
                const category = this.categories.find(c => c.slug === slug);
                if (category) {
                    const response = await this.apiRequest(`/api/articles?category=${category.id}`);
                    this.articles = response.data;
                    this.currentPage = 'home';
                }
            } catch (error) {
                console.error('加载分类文章失败:', error);
            }
        },

        // 用户认证
        async checkAuth() {
            try {
                const response = await this.apiRequest('/api/auth/me');
                this.user = response.data;
            } catch (error) {
                console.error('认证检查失败:', error);
                this.logout();
            }
        },

        // 用户登录
        async login() {
            try {
                const response = await this.apiRequest('/api/auth/login', {
                    method: 'POST',
                    body: JSON.stringify(this.loginForm)
                });

                this.token = response.data.token;
                this.user = response.data;
                localStorage.setItem('token', this.token);

                // 关闭模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                modal.hide();

                // 清空表单
                this.loginForm = { email: '', password: '' };

                alert('登录成功！');
            } catch (error) {
                alert('登录失败: ' + error.message);
            }
        },

        // 用户注册
        async register() {
            try {
                const response = await this.apiRequest('/api/auth/register', {
                    method: 'POST',
                    body: JSON.stringify(this.registerForm)
                });

                this.token = response.data.token;
                this.user = response.data;
                localStorage.setItem('token', this.token);

                // 关闭模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
                modal.hide();

                // 清空表单
                this.registerForm = { username: '', email: '', password: '', nickname: '' };

                alert('注册成功！');
            } catch (error) {
                alert('注册失败: ' + error.message);
            }
        },

        // 退出登录
        logout() {
            this.user = null;
            this.token = null;
            localStorage.removeItem('token');
            alert('已退出登录');
        },

        // 加载我的文章
        async loadMyArticles() {
            try {
                const response = await this.apiRequest('/api/articles/my');
                this.myArticles = response.data;
            } catch (error) {
                console.error('加载我的文章失败:', error);
                this.myArticles = [];
            }
        },

        // 发布文章
        async publishArticle() {
            try {
                const response = await this.apiRequest('/api/articles', {
                    method: 'POST',
                    body: JSON.stringify(this.newArticle)
                });

                alert('文章发布成功！');
                this.newArticle = { title: '', summary: '', content: '', category_id: '' };
                this.loadMyArticles();
                this.adminTab = 'articles';
            } catch (error) {
                alert('发布失败: ' + error.message);
            }
        },

        // 编辑文章
        editArticle(article) {
            this.newArticle = { ...article };
            this.adminTab = 'new';
        },

        // 删除文章
        async deleteArticle(articleId) {
            if (confirm('确定要删除这篇文章吗？')) {
                try {
                    await this.apiRequest(`/api/articles/${articleId}`, {
                        method: 'DELETE'
                    });
                    alert('文章删除成功！');
                    this.loadMyArticles();
                } catch (error) {
                    alert('删除失败: ' + error.message);
                }
            }
        }
    }
});

// 全局错误处理
window.addEventListener('unhandledrejection', event => {
    console.error('Unhandled promise rejection:', event.reason);
});

// 启动应用
app.mount('#app');