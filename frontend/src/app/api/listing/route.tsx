import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import dotenv from "dotenv";
import Listing from "../../../model/Listing";


dotenv.config();



async function Post(req: Request) {
  await connectDB();

  try {

    const body = await req.json();

    const { nftContract, seller, tokenId, price, active } = body;

    if (!nftContract || !seller || !tokenId || !price || active === undefined) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const listing = new Listing({
      nftContract,
      seller,
      tokenId,
      price,
      active
    });
    await listing.save();
    return NextResponse.json(listing, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

