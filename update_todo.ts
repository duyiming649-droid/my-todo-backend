import cloud from '@lafjs/cloud'
// 导入MongoDB的ObjectId，用于处理id格式转换
import { ObjectId } from 'mongodb'

export default async function (ctx: FunctionContext) {
  // 1. 获取请求体中的id
  const body = ctx.body;
  const id = body.id;

  // 2. 校验id格式合法性
  const validateResult = validateIdFormat(id);
  if (!validateResult.ok) {
    return {
      ok: false,
      error: validateResult.error
    };
  }

  // 3. 获取MongoDB数据库实例
  const db = cloud.mongo.db;
  // 4. 获取list集合（表）
  const listCollection = db.collection('list');

  try {
    // 5. 将字符串id转换为MongoDB的ObjectId类型
    const objectId = new ObjectId(id);

    // 6. 先查询该id对应的文档是否存在
    const targetDoc = await listCollection.findOne({ _id: objectId });
    if (!targetDoc) {
      return {
        ok: false,
        error: `未找到id为${id}的记录`
      };
    }

    // 7. 更新isCompleted字段为相反值（$set + 取反原布尔值）
    const updateResult = await listCollection.updateOne(
      { _id: objectId }, // 查询条件：匹配id
      { $set: { isCompleted: !targetDoc.isCompleted } } // 更新逻辑：取反isCompleted
    );

    // 8. 返回成功响应（和现有接口风格统一）
    return {
      ok: true,
      data: {
        modifiedCount: updateResult.modifiedCount, // 实际修改的条数
        originalIsCompleted: targetDoc.isCompleted, // 原状态
        newIsCompleted: !targetDoc.isCompleted // 新状态
      }
    };
  } catch (error) {
    // 捕获异常（如ObjectId转换失败、数据库操作异常）
    return {
      ok: false,
      error: error instanceof Error ? error.message : '修改状态失败'
    };
  }
}

// 定义id格式校验函数（和插入接口的校验函数风格一致）
function validateIdFormat(id: any): { ok: boolean; error?: string } {
  // 校验1：id字段必须存在
  if (id === undefined || id === null) {
    return { ok: false, error: '缺少必填字段：id' };
  }
  // 校验2：id必须是字符串类型
  if (typeof id !== 'string') {
    return { ok: false, error: 'id字段必须是字符串类型' };
  }
  // 校验3：id不能为空字符串
  if (id.trim() === '') {
    return { ok: false, error: 'id字段不能是空字符串' };
  }
  // 校验4：id长度必须符合MongoDB ObjectId的规范（24位十六进制字符）
  if (!/^[0-9a-fA-F]{24}$/.test(id)) {
    return { ok: false, error: 'id格式错误，必须是24位十六进制字符串' };
  }
  // 所有校验通过
  return { ok: true };
}