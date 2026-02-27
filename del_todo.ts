import cloud from '@lafjs/cloud'
// 导入MongoDB的ObjectId，用于处理id格式转换
import { ObjectId } from 'mongodb'

export default async function (ctx: FunctionContext) {
  // 1. 获取请求体中的id
  const body = ctx.body;
  const id = body.id;

  // 2. 获取MongoDB数据库实例
  const db = cloud.mongo.db;
  // 3. 获取list集合（表）
  const listCollection = db.collection('list');

  // 4. 将字符串id转换为MongoDB的ObjectId类型
  const objectId = new ObjectId(id);

  // 5. 执行删除操作（删除匹配_id的单条数据）
  const deleteResult = await listCollection.deleteOne({ _id: objectId });

  // 6. 返回响应（保持和现有接口统一的风格）
  return {
    ok: deleteResult.deletedCount > 0,
    data: {
      deletedCount: deleteResult.deletedCount, // 实际删除的条数
      deletedId: id // 返回被删除的id
    }
  };
}