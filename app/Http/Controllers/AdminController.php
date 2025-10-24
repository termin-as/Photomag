<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use App\Models\Product;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function checkRule()
    {
        if (auth()->user()->rule === 'admin') {
            return response()->json(['isAdmin' => true]);
        }
        return response()->json(['isAdmin' => false]);
    }
    public function createProduct(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|min:4',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'image' => 'required|image',
            'brand_id' => 'required',
        ]);

        $image = $request->file('image');
        $filename = uniqid() . '.' . $image->getClientOriginalExtension();
        $image->move(public_path('image'), $filename);
        Product::create([
            'name' => $request['name'],
            'description' => $request['description'],
            'price' => $request['price'],
            'brand_id' => $request['brand_id'],
            'image' => $filename,
        ]);

        return response()->json(['message' => 'Товар успешно добавлен']);
    }

    public function createBrand(Request $request){
        $request->validate([
            'name'=> 'required|string|max:255|min:4',
        ]);
        Brand::create([
            'name'=> $request['name'],
        ]);

        return response()->json(['message' => 'Бренд успешно добавлен']);
    }
}
