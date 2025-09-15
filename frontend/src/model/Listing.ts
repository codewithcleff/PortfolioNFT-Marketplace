import mongoose, { Schema, Document } from "mongoose";

export interface Ilist extends Document {
    nftContract: string;
    seller: string;
    tokenId: number;
    price: string;
    active: boolean;
}



const listingSchema: Schema = new mongoose.Schema({
    nftContract: { type: String, required: true },
    seller: { type: String, required: true },
    tokenId: { type: Number, required: true },
    price: { type: String, required: true },
    active: { type: Boolean, required: true },
});

export default mongoose.model<Ilist>("Listing", listingSchema);