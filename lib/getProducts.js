import connectDB from './mongodb';
import Product from './models/Product';

// Server-side only. Returns plain, serialisable products (newest first).
export async function getProducts() {
  await connectDB();
  const raw = await Product.find({}).sort({ createdAt: -1 }).lean();
  return raw.map(({ _id, createdAt, updatedAt, __v, ...rest }) => ({
    ...JSON.parse(JSON.stringify(rest)),
    id: _id.toString(),
    createdAt: createdAt?.toISOString() || null,
    updatedAt: updatedAt?.toISOString() || null,
  }));
}
