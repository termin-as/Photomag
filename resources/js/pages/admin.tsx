import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { Label } from '@radix-ui/react-label';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";
import { Toaster, toast } from 'sonner';
import axios from 'axios';
import { AppFooter } from '@/components/app-footer';

export default function Dashboard() {
    const [product, setProduct] = useState({
        name: '',
        description: '',
        price: '',
        brand_id: '',
        image: null as File | null,
    });
    const [brandName, setBrandName] = useState('');
    const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);

    useEffect(() => {
        axios.get('/api/brands')
            .then(res => setBrands(res.data))
    }, [brandName]);

    const handleTextChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setProduct((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, files } = e.target;
        if (files && files[0]) {
            setProduct((prev) => ({
                ...prev,
                [name]: files[0],
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', product.name);
        formData.append('description', product.description);
        formData.append('price', product.price);
        formData.append('brand_id', product.brand_id);
        if (product.image) {
            formData.append('image', product.image);
        }

        try {
            const response = await axios.post('/admin/products', formData);

            toast.success(`Успех!`, {
                description: `Товар «${product.name}» успешно добавлен`,
            });
            setProduct({
                name: '',
                description: '',
                price: '',
                brand_id: '',
                image: null,
            });
        } catch (error: any) {
            toast.error(`Ошибка валидации`, {
                description: `Заполните все поля!`,
            });
        }
    };

    const handleSubmitBrand = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await axios.post('/admin/brands', {
                name: brandName,
            });
            toast.success(`Успех!`, {
                description: `Бренд ${brandName} успешно добавлен`,
            });
            setBrandName('');
        } catch (error: any) {
            toast.error(`Ошибка валидации`, {
                description: `Заполните все поля!`,
            });
        }
    };

    return (
        <>
            <AppLayout>
                <Head title="Панель администратора" />
                <Toaster richColors position="top-right" />
                <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                    <div className="grid auto-rows-min gap-10 md:grid-cols-2">
                        <Dialog>
                            <DialogTrigger asChild>
                                <div className="border-sidebar-border/70 dark:border-sidebar-border relative aspect-video overflow-hidden rounded-xl bg-indigo-800 text-white text-center content-center text-4xl font-bold  shadow-2xl cursor-pointer hover:text-gray-900 hover:bg-zinc-100 hover:scale-95 transition duration-300 hover:shadow-white">
                                    <h1>Добавить бренд</h1>
                                </div>
                            </DialogTrigger>
                            <DialogContent className='max-h-11/12 overflow-auto shadow-indigo-600 shadow-2xl'>
                                <DialogHeader>
                                    <DialogTitle className='text-center'>Добавление бренда</DialogTitle>
                                </DialogHeader>
                                <form className="space-y-4" onSubmit={handleSubmitBrand}>
                                    <Label htmlFor="brandName" className="block text-sm font-medium text-gray-700">Название бренда</Label>
                                    <Input
                                        minLength={4}
                                        id="brandName"
                                        className="border-indigo-600"
                                        type="text"
                                        name="brandName"
                                        placeholder="Название бренда"
                                        value={brandName}
                                        onChange={(e) => setBrandName(e.target.value)}
                                        required
                                    />
                                    <Button
                                        type="submit"
                                        className="w-full cursor-pointer bg-indigo-600 text-white transition duration-300 hover:scale-95 hover:bg-white hover:text-gray-900 shadow-indigo-600 shadow-none hover:shadow-xl"
                                    >
                                        Добавить бренд
                                    </Button>
                                </form>
                            </DialogContent>
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <div className="border-sidebar-border/70 dark:border-sidebar-border relative aspect-video overflow-hidden rounded-xl bg-indigo-800 text-white text-center content-center text-4xl font-bold  shadow-2xl cursor-pointer hover:text-gray-900 hover:bg-zinc-100 hover:scale-95 transition duration-300 hover:shadow-white">
                                    <h1>Добавить товар</h1>
                                </div>
                            </DialogTrigger>
                            <DialogContent className='max-h-11/12 overflow-auto shadow-indigo-600 shadow-2xl'>
                                <DialogHeader>
                                    <DialogTitle className='text-center'>Добавление товара</DialogTitle>
                                </DialogHeader>
                                <form className="space-y-4" onSubmit={handleSubmit}>
                                    <div>
                                        <Label htmlFor="name" className="block text-sm font-medium text-gray-700">Название</Label>
                                        <Input
                                            minLength={4}
                                            className='border-indigo-600'
                                            type="text"
                                            id="name"
                                            name="name"
                                            placeholder="Название"
                                            value={product.name}
                                            onChange={handleTextChange}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="description" className="block text-sm font-medium text-gray-700">Описание</Label>
                                        <Input
                                            className='border-indigo-600'
                                            type="text"
                                            id="description"
                                            name="description"
                                            placeholder="Описание"
                                            value={product.description}
                                            onChange={handleTextChange}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="brand_id" className="block text-sm font-medium text-gray-700">Бренд</Label>
                                        <Select
                                            required
                                            value={product.brand_id?.toString()}
                                            onValueChange={(value) =>
                                                setProduct({ ...product, brand_id: value })
                                            }
                                        >
                                            <SelectTrigger id="brand_id" className="w-full border-indigo-600">
                                                <SelectValue placeholder="Бренд" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {brands.map((brand) => (
                                                    <SelectItem key={brand.id} value={brand.id.toString()}>
                                                        {brand.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label htmlFor="price" className="block text-sm font-medium text-gray-700">Цена</Label>
                                        <Input
                                            className='border-indigo-600'
                                            type="number"
                                            id="price"
                                            name="price"
                                            placeholder="Цена"
                                            value={product.price}
                                            onChange={handleTextChange}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="image" className="block text-sm font-medium text-gray-700">Изображение</Label>
                                        <Input
                                            className='border-indigo-600'
                                            type="file"
                                            id="image"
                                            name="image"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            required
                                        />
                                    </div>
                                    <Button className='cursor-pointer bg-indigo-600 text-white transition duration-300 hover:scale-95 hover:bg-white hover:text-gray-900 shadow-indigo-600 shadow-none hover:shadow-xl w-full' type="submit">Добавить</Button>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>
                    <Link href={route('main')} className="border-sidebar-border/70 dark:border-sidebar-border relative aspect-video overflow-hidden rounded-xl bg-indigo-800 text-white text-center content-center text-4xl font-bold shadow-2xl cursor-pointer hover:text-gray-900 hover:bg-zinc-100 hover:scale-95 transition duration-300 hover:shadow-white">
                        <h1>Страница магазина</h1>
                    </Link>
                </div>
            </AppLayout>
            <AppFooter />
        </>
    );
}
