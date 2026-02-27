import cloud from '@lafjs/cloud'
export default async function (ctx: FunctionContext) {

    // 1. 获取MongoDB数据库实例
    const db = cloud.mongo.db;
    // 2. 获取list集合（表）
    const listCollection = db.collection('list');
    // 3. 查询集合中所有数据（find({}) 表示无查询条件，toArray() 转换为数组）
    const allData = await listCollection.find({}).toArray();

    // 4. 返回成功响应（标准laf响应格式）
    return{
      ok: true,
      list: allData   };       // 返回查询到的所有数据 
}