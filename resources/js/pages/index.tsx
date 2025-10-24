import AppLayout from "@/layouts/app-layout";
import { Head, Link } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

import Autoplay from "embla-carousel-autoplay";

import { AppFooter } from "@/components/app-footer";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface Product {
    id: number;
    name: string;
    image: string;
    price: string;
}

export default function Index() {
    const [products, setProducts] = useState<Product[]>([]);
    const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));

    useEffect(() => {
        axios.get("/api/products").then((res) => {
            const firstFive = res.data.slice(0, 5);
            setProducts(firstFive);
        });
    }, []);

    return (
        <div className="font-sans">
            <AppLayout>
                <Head title="Магазин фотоаппаратов" />

                <div className="w-full sm:w-11/12 mx-auto my-5 flex justify-center">
                    <Carousel
                        plugins={[plugin.current]}
                        className="w-11/12 sm:w-full"
                    >
                        <CarouselContent>
                            
                            {products.map((product) => (
                                <CarouselItem key={product.id} className="basis-full flex justify-center">
                                    <img
                                        src={`/image/${product.image}`}
                                        alt={product.name}
                                        className="w-full h-90 sm:h-110 sm:w-6/12 sm:object-cover rounded-2xl"
                                    />
                                </CarouselItem>
                                
                            ))}
                            
                        </CarouselContent>
                        
                        <div className="hidden sm:flex">
                        <CarouselPrevious className="bg-indigo-600 text-white hover:text-gray-900 hover:bg-white hover:shadow-2xl hover:shadow-indigo-600 duration-300 transition cursor-pointer" />
                        <CarouselNext className="bg-indigo-600 text-white hover:text-gray-900 hover:bg-white hover:shadow-2xl hover:shadow-indigo-600 duration-300 transition cursor-pointer" />
                        </div>
                    </Carousel>
                </div>
                <Card className="object-center shadow-2xl mx-4">
                    <CardHeader><h2 className="text-3xl font-bold text-center mb-4">Добро пожаловать в наш магазин!</h2></CardHeader>
                    <CardContent><p className="text-lg text-justify text-gray-700">
                        Мы предлагаем широкий выбор фотоаппаратов для профессионалов и любителей фотографии.
                        В нашем ассортименте вы найдёте современные камеры от ведущих брендов.
                        Наслаждайтесь качеством, надежностью и выгодными ценами. Погрузитесь в мир фотографии вместе с нами!
                    </p>

                    </CardContent>
                    <div className="flex justify-center">
                        <Link
                            href={route('main')}
                            className="text-center cursor-pointer bg-indigo-600 text-white transition duration-300 hover:scale-95 hover:bg-white hover:text-gray-900 shadow-indigo-600 shadow-none hover:shadow-xl w-1/2 mt-4 p-4 font-bold text-2xl sm:text-4xl rounded-xl"
                        >
                            К покупкам!
                        </Link>
                    </div>
                </Card>
            </AppLayout>
            <AppFooter />
            </div>
    );
}