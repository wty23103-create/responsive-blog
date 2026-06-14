// 1. 全局变量获取DOM节点
const themeBtn = document.getElementById('themeBtn');
const body = document.body;
const categoryItems = document.querySelectorAll('.category-item');
const articleList = document.querySelector('.article-list');
const commentForm = document.getElementById('commentForm');
const commentInput = document.getElementById('commentInput');
const tipText = document.querySelector('.tip-text');
const commentList = document.querySelector('.comment-list');

// 2. 博客文章模拟数据
const articleData = [
    { id: 1, title: "HTML5语义化标签使用总结", cate: "tech", content: "header、nav、article等语义标签可以优化页面结构，提升SEO效果。" },
    { id: 2, title: "CSS Flex布局实战技巧", cate: "tech", content: "Flex布局是移动端布局的首选，简单易用，适配性极强。" },
    { id: 3, title: "周末出游生活随笔", cate: "life", content: "周末外出游玩，放松身心，记录日常美好瞬间。" },
    { id: 4, title: "Web前端学习月度总结", cate: "study", content: "本月学习了HTML、CSS、JavaScript基础，夯实前端基本功。" },
    { id: 5, title: "JavaScript表单验证详解", cate: "tech", content: "前端表单验证可以减少无效请求，提升用户体验。" }
];

// ===================== 功能1：暗黑模式切换 + 本地存储 =====================
// 页面加载读取主题状态
function initTheme() {
    const darkStatus = localStorage.getItem('blogDarkMode') === 'true';
    if (darkStatus) {
        body.classList.add('dark-mode');
    }
}
// 切换主题事件
themeBtn.addEventListener('click', function () {
    body.classList.toggle('dark-mode');
    // 保存状态到本地存储
    const nowStatus = body.classList.contains('dark-mode');
    localStorage.setItem('blogDarkMode', nowStatus);
});

// ===================== 功能2：文章分类筛选 =====================
// 渲染文章列表
function renderArticle(dataList) {
    let htmlStr = '';
    dataList.forEach(art => {
        htmlStr += `
            <div class="article-card">
                <h3>${art.title}</h3>
                <p>${art.content}</p>
            </div>
        `;
    });
    articleList.innerHTML = htmlStr;
}
// 初始渲染全部文章
renderArticle(articleData);

// 分类点击事件
categoryItems.forEach(item => {
    item.addEventListener('click', function () {
        // 清除所有选中样式
        categoryItems.forEach(i => i.classList.remove('active'));
        // 当前标签选中
        this.classList.add('active');
        const cateType = this.dataset.cate;

        // 筛选逻辑
        if (cateType === 'all') {
            renderArticle(articleData);
        } else {
            const filterResult = articleData.filter(art => art.cate === cateType);
            renderArticle(filterResult);
        }
    });
});

// ===================== 功能3：评论表单验证 + 评论本地存储 =====================
// 渲染评论列表
function renderComment(commentArr) {
    let htmlStr = '';
    commentArr.forEach(comm => {
        htmlStr += `
            <div class="comment-item">
                <p>${comm.content}</p>
                <span>评论时间：${comm.time}</span>
            </div>
        `;
    });
    commentList.innerHTML = htmlStr;
}

// 页面加载读取历史评论
function initComment() {
    const commentData = JSON.parse(localStorage.getItem('blogComments')) || [];
    renderComment(commentData);
}

// 表单提交验证
commentForm.addEventListener('submit', function (e) {
    // 阻止表单默认刷新
    e.preventDefault();
    // 去除首尾空格，判断非空
    const inputVal = commentInput.value.trim();
    if (inputVal === '') {
        tipText.innerText = '❌ 评论内容不能为空，请输入有效内容！';
        tipText.style.color = 'red';
        return;
    }
    // 验证通过，清空提示
    tipText.innerText = '';

    // 构造新评论对象
    const newComment = {
        id: Date.now(),
        content: inputVal,
        time: new Date().toLocaleString()
    };

    // 读取本地评论、追加数据
    let commentArr = JSON.parse(localStorage.getItem('blogComments')) || [];
    commentArr.unshift(newComment); // 新评论放在最顶部
    localStorage.setItem('blogComments', JSON.stringify(commentArr));

    // 重新渲染 + 清空输入框
    renderComment(commentArr);
    commentInput.value = '';
});

// 页面初始化执行所有加载函数
window.onload = function () {
    initTheme();
    initComment();
}