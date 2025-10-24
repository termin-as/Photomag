<?php

namespace App\Http\Controllers;

use App\Mail\ProductPickupMail;
use App\Models\Brand;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ProductController extends Controller
{
    public function getProducts()
    {
        $products = Product::all();
        return response()->json($products);
    }

    public function getBrands()
    {
        $brands = Brand::all();
        return response()->json($brands);
    }

    public function delete($id)
    {
        $product = Product::find($id);

        $imagePath = public_path('image/' . $product->image);
        if (file_exists($imagePath)) {
            unlink($imagePath);
        }

        $product->delete();

        return response()->json(['message' => 'Product deleted successfully']);
    }

    public function update(Request $request, $id)
    {
        $product = Product::find($id);
        $request->validate([
            'name' => 'required|string|max:255|min:4',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'image' => 'nullable|image',
            'brand_id' => 'required',
        ]);
        $product->name = $request->name;
        $product->description = $request->description;
        $product->price = $request->price;
        $product->brand_id = $request->brand_id;

        if ($request->hasFile('image')) {
            $oldImagePath = public_path('image/' . $product->image);
            if (file_exists($oldImagePath)) {
                unlink($oldImagePath);
            }

            $image = $request->file('image');
            $filename = uniqid() . '.' . $image->getClientOriginalExtension();
            $image->move(public_path('image'), $filename);
            $product->image = $filename;
        }

        $product->save();

        return response()->json(['message' => 'Product updated successfully']);
    }

    public function sendMessage(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'product_id' => 'required|integer|exists:products,id',
        ]);

        $product = Product::findOrFail($request->product_id);

        $email = $request->email;

        Mail::to($email)->send(new ProductPickupMail($product));

        return response()->json(['message' => 'Ждём вас за покупкой!']);
    }
}
