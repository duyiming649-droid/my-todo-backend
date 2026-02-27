import cloud from '@lafjs/cloud'

export default async function (ctx: FunctionContext) {
  // 1. 获取请求体数据
  const body = ctx.body;

  // 2. 严格校验数据格式
  const validateResult = validateBodyFormat(body);
  // 校验失败则直接返回错误
  if (!validateResult.ok) {
    return {
      ok: false,
      error: validateResult.error
    };
  }

  // 3. 校验通过，执行插入逻辑
  const db = cloud.mongo.db;
  const listCollection = db.collection('list');
  const result = await listCollection.insertOne(body);

  // 4. 返回成功响应
  return {
    ok: true,
    data: result
  };
}

// 定义数据格式校验函数
function validateBodyFormat(data: any): { ok: boolean; error?: string } {
  // 校验1：数据不能为空（null/undefined/空对象）
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { ok: false, error: '输入数据必须是非空的JSON对象' };
  }

  // 校验2：必须包含value字段，且为非空字符串
  if (!('value' in data)) {
    return { ok: false, error: '缺少必填字段：value' };
  }
  if (typeof data.value !== 'string' || data.value.trim() === '') {
    return { ok: false, error: 'value字段必须是非空的字符串' };
  }

  // 校验3：必须包含isCompleted字段，且为布尔值
  if (!('isCompleted' in data)) {
    return { ok: false, error: '缺少必填字段：isCompleted' };
  }
  if (typeof data.isCompleted !== 'boolean') {
    return { ok: false, error: 'isCompleted字段必须是布尔值（true/false）' };
  }

  // 所有校验通过
  return { ok: true };
}