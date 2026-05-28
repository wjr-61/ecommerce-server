const express = require('express');
const app = express();
app.use(express.json());

// 预设用户
const DEFAULT_USERS = [
  { username: 'admin', password: '123456', nickname: '管理员', phone: '13800000000', uid: 'u001' },
  { username: 'test', password: '123456', nickname: '测试用户', phone: '13900000001', uid: 'u002' },
  { username: 'user1', password: '123456', nickname: '用户小明', phone: '138****8888', uid: 'u003' }
];

// 运行时注册用户
const runtimeUsers = [];

// 商品数据
const GOODS_DATA = [
  { id: 1, name: '华为 Mate 60 Pro 智能手机 512GB', categoryId: 1, price: 6999, originalPrice: 7999, sales: 25300, rating: 4.9, description: '搭载麒麟9000S芯片，支持卫星通话，超可靠玄武架构，6.82英寸OLED曲面屏，5000mAh大容量电池，支持88W有线快充。', specs: ['雅丹黑', '白沙银', '南糯紫'], stock: 500, image: '' },
  { id: 2, name: 'Apple MacBook Pro 14英寸 M3芯片', categoryId: 2, price: 12999, originalPrice: 14999, sales: 18200, rating: 4.8, description: 'M3芯片，14.2英寸Liquid Retina XDR显示屏，18GB统一内存，512GB固态硬盘，长达17小时电池续航。', specs: ['深空黑', '银色'], stock: 200, image: '' },
  { id: 3, name: '戴森 V15 无绳吸尘器', categoryId: 3, price: 4990, originalPrice: 5990, sales: 32100, rating: 4.7, description: '激光探测微尘，压电式传感器，LCD屏幕实时显示，60分钟续航，整机HEPA过滤。', specs: ['标准版', '旗舰版'], stock: 800, image: '' },
  { id: 4, name: 'Nike Air Max 270 男子运动鞋', categoryId: 4, price: 899, originalPrice: 1199, sales: 56700, rating: 4.6, description: 'Air Max 270气垫，网面鞋面，橡胶外底，舒适缓震，适合日常休闲和运动穿着。', specs: ['40', '41', '42', '43', '44'], stock: 1500, image: '' },
  { id: 5, name: 'SK-II 神仙水 230ml 精华液', categoryId: 5, price: 1370, originalPrice: 1590, sales: 89200, rating: 4.9, description: '经典PITERA™精华，改善肌肤纹理，提亮肤色，保湿滋润，适合所有肤质。', specs: ['230ml', '160ml'], stock: 2000, image: '' },
  { id: 6, name: '三只松鼠 坚果大礼包 1818g', categoryId: 6, price: 128, originalPrice: 198, sales: 156000, rating: 4.5, description: '含夏威夷果、巴旦木、腰果等10种坚果，年货送礼佳品，独立包装。', specs: ['1818g', '988g'], stock: 5000, image: '' },
  { id: 7, name: '乐高 机械组 兰博基尼 42115', categoryId: 7, price: 2699, originalPrice: 3299, sales: 8900, rating: 4.9, description: '1:8比例，3696颗粒，可动V12引擎，8速变速箱，适合18岁以上玩家，收藏级模型。', specs: ['标准版'], stock: 150, image: '' },
  { id: 8, name: '小米 空气净化器 4 Pro', categoryId: 8, price: 1499, originalPrice: 1799, sales: 45800, rating: 4.7, description: 'CADR值500m³/h，适用面积60㎡，OLED触控屏，支持米家APP远程控制，静音运行。', specs: ['白色', '黑色'], stock: 900, image: '' },
  { id: 9, name: 'iPhone 15 Pro Max 256GB', categoryId: 1, price: 8999, originalPrice: 9999, sales: 98700, rating: 4.8, description: 'A17 Pro芯片，钛金属设计，4800万像素主摄，5倍光学变焦，USB-C接口。', specs: ['原色钛金属', '蓝色钛金属', '白色钛金属', '黑色钛金属'], stock: 350, image: '' },
  { id: 10, name: '联想 ThinkPad X1 Carbon 2024', categoryId: 2, price: 10999, originalPrice: 12999, sales: 12000, rating: 4.7, description: '第14代英特尔酷睿Ultra 7处理器，14英寸2.8K OLED屏，16GB内存，1TB SSD，重量仅1.08kg。', specs: ['16GB+1TB', '32GB+1TB'], stock: 180, image: '' },
  { id: 11, name: '格力 变频空调 1.5匹 冷暖', categoryId: 3, price: 3299, originalPrice: 3999, sales: 67500, rating: 4.6, description: '新一级能效，变频冷暖，自清洁，WiFi智能控制，低至18分贝静音。', specs: ['1.5匹', '1匹', '2匹'], stock: 600, image: '' },
  { id: 12, name: 'Adidas 三叶草 经典卫衣', categoryId: 4, price: 399, originalPrice: 599, sales: 34500, rating: 4.5, description: '纯棉面料，经典三叶草Logo，宽松版型，秋冬百搭单品。', specs: ['S', 'M', 'L', 'XL', 'XXL'], stock: 2300, image: '' }
];

// 订单缓存
const orders = [
  {
    orderId: 'mock_1', orderNo: 'SO17000000010001', status: '待发货',
    items: [{ goodsId: 1, goodsName: '华为 Mate 60 Pro', goodsPrice: 6999, goodsImage: '', spec: '雅丹黑', quantity: 1, imageColor: '#FF6B6B' }],
    totalAmount: 6999, freight: 0, payAmount: 6999,
    receiverName: '张三', receiverPhone: '138****8888', receiverAddress: '广东省深圳市南山区科技园路1号',
    createTime: new Date(Date.now() - 86400000).toISOString(), payTime: ''
  },
  {
    orderId: 'mock_2', orderNo: 'SO17000000020002', status: '已发货',
    items: [{ goodsId: 3, goodsName: '戴森 V15 无绳吸尘器', goodsPrice: 4990, goodsImage: '', spec: '标准版', quantity: 1, imageColor: '#45B7D1' }],
    totalAmount: 4990, freight: 0, payAmount: 4990,
    receiverName: '张三', receiverPhone: '138****8888', receiverAddress: '广东省深圳市南山区科技园路1号',
    createTime: new Date(Date.now() - 172800000).toISOString(), payTime: new Date(Date.now() - 172800000).toISOString()
  }
];

// ---- 登录 ----
app.post('/login', function(req, res) {
  var username = req.body.username;
  var password = req.body.password;
  if (!username || !password) {
    return res.json({ success: false, message: '用户名和密码不能为空' });
  }
  var allUsers = DEFAULT_USERS.concat(runtimeUsers);
  for (var i = 0; i < allUsers.length; i++) {
    if (allUsers[i].username === username && allUsers[i].password === password) {
      return res.json({
        success: true,
        uid: allUsers[i].uid,
        nickname: allUsers[i].nickname,
        phone: allUsers[i].phone,
        token: 'token_' + allUsers[i].uid + '_' + Date.now()
      });
    }
  }
  res.json({ success: false, message: '用户名或密码错误' });
});

// ---- 注册 ----
app.post('/register', function(req, res) {
  var username = req.body.username;
  var password = req.body.password;
  var phone = req.body.phone || '';
  if (!username || !password) {
    return res.json({ success: false, message: '用户名和密码不能为空' });
  }
  if (password.length < 6) {
    return res.json({ success: false, message: '密码至少6位' });
  }
  var allUsers = DEFAULT_USERS.concat(runtimeUsers);
  for (var i = 0; i < allUsers.length; i++) {
    if (allUsers[i].username === username) {
      return res.json({ success: false, message: '用户名已存在' });
    }
  }
  runtimeUsers.push({
    uid: 'u' + Date.now(),
    username: username,
    password: password,
    phone: phone,
    nickname: '用户' + username,
    avatar: '',
    balance: 0,
    createTime: new Date().toISOString()
  });
  res.json({ success: true, message: '注册成功' });
});

// ---- 商品列表 ----
app.post('/getGoods', function(req, res) {
  var categoryId = req.body.categoryId;
  var goodsList = GOODS_DATA;
  if (categoryId && categoryId > 0) {
    goodsList = GOODS_DATA.filter(function(g) { return g.categoryId === categoryId; });
  }
  res.json({ success: true, data: goodsList });
});

// ---- 商品详情 ----
app.post('/getGoodsDetail', function(req, res) {
  var goodsId = req.body.goodsId;
  if (!goodsId) {
    return res.json({ success: false, message: '商品ID不能为空' });
  }
  for (var i = 0; i < GOODS_DATA.length; i++) {
    if (GOODS_DATA[i].id === goodsId) {
      return res.json({ success: true, data: GOODS_DATA[i] });
    }
  }
  res.json({ success: false, message: '商品不存在' });
});

// ---- 搜索 ----
app.post('/searchGoods', function(req, res) {
  var keyword = req.body.keyword;
  if (!keyword || !keyword.trim()) {
    return res.json({ success: true, data: [] });
  }
  var kw = keyword.trim().toLowerCase();
  var results = GOODS_DATA.filter(function(g) {
    return g.name.toLowerCase().indexOf(kw) !== -1;
  });
  res.json({ success: true, data: results });
});

// ---- 创建订单 ----
app.post('/createOrder', function(req, res) {
  var b = req.body;
  if (!b.items || b.items.length === 0) {
    return res.json({ success: false, message: '订单商品不能为空' });
  }
  var orderId = 'order_' + Date.now();
  var orderNo = b.orderNo || ('SO' + Date.now());
  var newOrder = {
    orderId: orderId,
    orderNo: orderNo,
    status: b.status || '待付款',
    items: b.items || [],
    totalAmount: b.totalAmount || 0,
    freight: b.freight || 0,
    payAmount: b.payAmount || 0,
    receiverName: b.receiverName || '',
    receiverPhone: b.receiverPhone || '',
    receiverAddress: b.receiverAddress || '',
    remark: b.remark || '',
    createTime: new Date().toISOString(),
    payTime: ''
  };
  orders.unshift(newOrder);
  res.json({ success: true, orderId: orderId, orderNo: orderNo, message: '订单创建成功' });
});

// ---- 订单列表 ----
app.post('/getOrders', function(req, res) {
  var status = req.body.status;
  var result = orders;
  if (status && status !== '全部') {
    result = orders.filter(function(o) { return o.status === status; });
  }
  res.json({ success: true, data: result });
});

// ---- 订单详情 ----
app.post('/getOrderDetail', function(req, res) {
  var orderId = req.body.orderId;
  if (!orderId) {
    return res.json({ success: false, message: '订单ID不能为空' });
  }
  for (var i = 0; i < orders.length; i++) {
    if (orders[i].orderId === orderId) {
      return res.json({ success: true, data: orders[i] });
    }
  }
  res.json({ success: false, message: '订单不存在' });
});

// ---- 取消订单 ----
app.post('/cancelOrder', function(req, res) {
  var orderId = req.body.orderId;
  if (!orderId) {
    return res.json({ success: false, message: '订单ID不能为空' });
  }
  for (var i = 0; i < orders.length; i++) {
    if (orders[i].orderId === orderId) {
      orders[i].status = '已取消';
      return res.json({ success: true, message: '订单已取消' });
    }
  }
  res.json({ success: false, message: '订单不存在' });
});

// ---- 确认收货 ----
app.post('/confirmReceive', function(req, res) {
  var orderId = req.body.orderId;
  if (!orderId) {
    return res.json({ success: false, message: '订单ID不能为空' });
  }
  for (var i = 0; i < orders.length; i++) {
    if (orders[i].orderId === orderId) {
      orders[i].status = '已完成';
      return res.json({ success: true, message: '已确认收货' });
    }
  }
  res.json({ success: false, message: '订单不存在' });
});

// 健康检查
app.get('/', function(req, res) {
  res.json({ status: 'ok', message: '潮品商城后端服务运行中' });
});

var PORT = process.env.PORT || 3000;
app.listen(PORT, function() {
  console.log('Server running on port ' + PORT);
});
