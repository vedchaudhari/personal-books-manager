import { Schema, model, models, Document, Types } from 'mongoose';
import type { BookStatus } from '@/types';

export interface IBookDocument extends Document {
    userId: Types.ObjectId;
    title: string;
    author: string;
    tags: string[];
    status: BookStatus;
    createdAt: Date;
    updatedAt: Date;
}

const BookSchema = new Schema<IBookDocument>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'userId is required'],
        },
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
        },
        author: {
            type: String,
            required: [true, 'Author is required'],
            trim: true,
        },
        tags: {
            type: [String],
            default: [],
        },
        status: {
            type: String,
            enum: ['want_to_read', 'reading', 'completed'],
            default: 'want_to_read',
        },
    },
    { timestamps: true }
);

BookSchema.index({ userId: 1, status: 1 });
BookSchema.index({ userId: 1, tags: 1 });

const Book = models.Book || model<IBookDocument>('Book', BookSchema);
export default Book;
