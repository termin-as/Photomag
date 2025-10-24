import AppLayout from "@/layouts/app-layout";
import { Head } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { Toaster, toast } from 'sonner';
import { Label } from "@radix-ui/react-label";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";
import axios from "axios";

import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AppFooter } from "@/components/app-footer";
import { Loader2 } from "lucide-react";
import { Description } from "@radix-ui/react-dialog";
import { Checkbox } from "@/components/ui/checkbox";

interface Product {
    id: number;
    name: string;
    description: string;
    price: string;
    image: string | File;
    brand_id: number;
}

interface Brand {
    id: number;
    name: string;
}

export default function MainPage() {
    const [isOrderDialogOpen, setIsOrderDialogOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [brands, setBrands] = useState<Brand[]>([]);
    const [selectedBrand, setSelectedBrand] = useState<string>("");
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [search, setSearch] = useState<string>("");
    const [minPrice, setMinPrice] = useState<string>("");
    const [maxPrice, setMaxPrice] = useState<string>("");
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [admin, setAdmin] = useState(false)
    const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isAgreementChecked, setIsAgreementChecked] = useState(false);
    const [isPrivacyDialogOpen, setIsPrivacyDialogOpen] = useState(false);


    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.post(route('checkRule'))
            if (response.data.isAdmin == true) {
                setAdmin(true);
            }
            if (response.data.isAdmin == false) {
                setAdmin(false);
            }
        }
        fetchData()
    }, [])

    useEffect(() => {
        axios
            .get("/api/brands")
            .then((res) => setBrands(res.data))
    }, []);

    useEffect(() => {
        axios
            .get("/api/products")
            .then((res) => {
                setProducts(res.data);
                setFilteredProducts(res.data);
            })
    }, [editingProduct]);


    const filterProducts = () => {
        let filtered = products;

        if (search) {
            filtered = filtered.filter((product) =>
                product.name.toLowerCase().includes(search.toLowerCase())
            );
        }


        if (minPrice) {
            filtered = filtered.filter((product) => parseFloat(product.price) >= parseFloat(minPrice));
        }
        if (maxPrice) {
            filtered = filtered.filter((product) => parseFloat(product.price) <= parseFloat(maxPrice));
        }
        if (selectedBrand) {
            filtered = filtered.filter(
                (product) => product.brand_id?.toString() === selectedBrand
            );
        }

        setFilteredProducts(filtered);
    };

    useEffect(() => {
        filterProducts();
    }, [search, minPrice, maxPrice, selectedBrand]);


    const resetFilters = () => {
        setSelectedBrand("");
        setSearch("");
        setMinPrice("");
        setMaxPrice("");
    };


    const handleEdit = (product: Product) => {
        setEditingProduct(product);
    };


    const handleSaveEdit = () => {
        if (editingProduct) {
            const formData = new FormData();
            formData.append('name', editingProduct.name);
            formData.append('description', editingProduct.description);
            formData.append('price', editingProduct.price);
            formData.append('brand_id', editingProduct.brand_id.toString());
            formData.append('_method', 'PUT');

            if (editingProduct.image instanceof File) {
                formData.append('image', editingProduct.image);
            }

            axios
                .post(`/api/products/${editingProduct.id}`, formData)
                .then((response) => {

                    const updatedProducts = products.map((product) =>
                        product.id === editingProduct.id ? editingProduct : product
                    );
                    setProducts(updatedProducts);
                    setFilteredProducts(updatedProducts);
                    setEditingProduct(null);
                    toast.success(`Успех!`, {
                        description: `Товар ${editingProduct.name} успешно обновлён`,
                    });
                })
                .catch((error) => {
                    toast.error(`Ошибка сохранения изменений!`, {
                        description: `Товар ${editingProduct.name} не был обновлён, выберите бренд`,
                    });
                });
        }
    };

    const handleDelete = (id: number) => {
        axios
            .delete(`/api/products/${id}`)
            .then(() => {

                const updatedProducts = products.filter((product) => product.id !== id);
                setProducts(updatedProducts);
                setFilteredProducts(updatedProducts);
                toast.success(`Успех!`, {
                    description: `Товар успешно удалён`,
                });
            })
            .catch((error) => {
                toast.error(`Ошибка!`, {
                    description: `Произошла ошибка при удалении товара`,
                });
            });
    };
    const sendEmail = async (productId: number, email: string) => {
        try {
            setLoading(true);
            const response = await axios.post('/send-mail', {
                email,
                product_id: productId,
            });
            setLoading(false);
            setEmail('');
            setSelectedProduct(null);
            setIsOrderDialogOpen(false);
            toast.success('Письмо отправлено!', {
                description: response.data.message,
            });
        } catch (error: any) {
            setLoading(false);
            toast.error('Ошибка при отправке письма!', {
                description: 'Введите корректный email',
            });
        }
    };

    return (
        <>

            <AppLayout>
                <Head title="ФотоМаг" />
                <Toaster richColors position="top-right" />
                <div className="mx-5">
                    <div className="mb-6 mt-2">
                        <Card className="shadow-2xl">
                            <CardHeader>
                                <CardTitle className="text-center">Фильтры</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex gap-4">
                                        <div className="w-full">
                                            <Label htmlFor="search" className="block text-sm font-medium text-gray-700">
                                                Поиск
                                            </Label>
                                            <Input
                                                id="search"
                                                type="text"
                                                placeholder="Поиск"
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                className="w-full border-indigo-600 focus:ring-indigo-600"
                                            />
                                        </div>
                                        <div className="w-full">
                                            <Label htmlFor="brand" className="block text-sm font-medium text-gray-700">
                                                Бренд
                                            </Label>
                                            <Select

                                                value={selectedBrand}
                                                onValueChange={(value) => setSelectedBrand(value)}
                                            >
                                                <SelectTrigger id="brand" className="w-full border-indigo-600">
                                                    <SelectValue placeholder="Выберите бренд" />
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
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-full">
                                            <Label htmlFor="minPrice" className="block text-sm font-medium text-gray-700">
                                                Минимальная цена
                                            </Label>
                                            <Input
                                                id="minPrice"
                                                type="number"
                                                placeholder="Минимальная цена"
                                                value={minPrice}
                                                onChange={(e) => setMinPrice(e.target.value)}
                                                className="w-full border-indigo-600 focus:ring-indigo-600"
                                            />
                                        </div>
                                        <div className="w-full">
                                            <Label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700">
                                                Максимальная цена
                                            </Label>
                                            <Input
                                                id="maxPrice"
                                                type="number"
                                                placeholder="Максимальная цена"
                                                value={maxPrice}
                                                onChange={(e) => setMaxPrice(e.target.value)}
                                                className="w-full border-indigo-600 focus:ring-indigo-600"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter>

                                <Button
                                    onClick={resetFilters}
                                    className="cursor-pointer bg-red-600 text-white transition duration-300 hover:scale-95 hover:bg-white hover:text-gray-900 shadow-red-600 shadow-none hover:shadow-xl w-full"
                                >
                                    Сбросить фильтры
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                    <Dialog open={isProductDialogOpen} onOpenChange={setIsProductDialogOpen}>
                        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-10">
                            {filteredProducts.map((product) => (

                                <Card
                                    key={product.id}
                                    className="text-left p-0 rounded-xl shadow-2xl hover:scale-95 duration-300 transition"
                                >


                                    <DialogTrigger asChild>
                                        <img
                                            title={product.name}
                                            onClick={() => setSelectedProduct(product)}
                                            src={`/image/${product.image}`}
                                            alt={product.name}
                                            className="h-80 w-full object-cover cursor-pointer rounded-t-xl"
                                        />
                                    </DialogTrigger>
                                    <CardHeader>
                                        <CardTitle>
                                            <p className="text-lg font-bold text-indigo-600">
                                                {product.price} ₽
                                            </p>
                                            <DialogTrigger asChild>

                                                <p onClick={() => setSelectedProduct(product)} className="text-gray-900 cursor-pointer hover:text-indigo-600 truncate w-full" title={product.name}>
                                                    {product.name}
                                                </p>
                                            </DialogTrigger>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardFooter className="flex flex-col">
                                        {admin && <div className="flex justify-between mb-4">
                                            <Button
                                                onClick={() => handleEdit(product)}
                                                className="cursor-pointer bg-indigo-600 text-white transition duration-300 hover:scale-95 hover:bg-white hover:text-gray-900 shadow-indigo-600 shadow-none hover:shadow-xl w-1/2 mx-1"
                                            >
                                                Редактировать
                                            </Button>
                                            <Button
                                                onClick={() => handleDelete(product.id)}
                                                className="cursor-pointer bg-red-600 text-white transition duration-300 hover:scale-95 hover:bg-white hover:text-gray-900 shadow-red-600 shadow-none hover:shadow-xl w-1/2 mx-1"
                                            >
                                                Удалить
                                            </Button>
                                        </div>}
                                    </CardFooter>
                                </Card>

                            ))}
                        </div>
                        <DialogContent className="max-h-11/12 overflow-auto p-0 rounded-xl shadow-indigo-600 shadow-2xl">
                            <DialogHeader>
                                <img
                                    src={`/image/${selectedProduct?.image}`}
                                    alt={selectedProduct?.name}
                                    className="max-h-150 w-full object-cover rounded-t-xl"
                                />
                            </DialogHeader>
                            <div className="space-y-4 break-all whitespace-pre-wrap pb-3 mx-5 text-justify">
                                <p className="text-center font-bold">{selectedProduct?.name}</p>
                                <p className="text-gray-700">
                                    {selectedProduct?.description}
                                </p>
                                <p className="text-indigo-600 font-semibold text-xl">
                                    {selectedProduct?.price} ₽
                                </p>
                                <Button
                                    className="mt-2 bg-green-600 text-white hover:bg-white hover:text-gray-900 shadow-green-600 hover:shadow-xl w-full cursor-pointer hover:scale-95 transition duration-300"
                                    onClick={() => {
                                        setIsOrderDialogOpen(true);
                                        setIsProductDialogOpen(false);
                                    }}
                                >
                                    Оформить
                                </Button>
                            </div>

                        </DialogContent>
                    </Dialog>
                    {editingProduct && (
                        <Dialog open={true} onOpenChange={() => setEditingProduct(null)}>
                            <DialogContent className="max-h-11/12 overflow-auto shadow-indigo-600 shadow-2xl">
                                <DialogHeader>
                                    <DialogTitle>Редактировать товар</DialogTitle>
                                </DialogHeader>
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        handleSaveEdit();
                                    }}
                                    className="space-y-4"
                                >
                                    <Label htmlFor="editName" className="block text-sm font-medium text-gray-700">
                                        Название
                                    </Label>
                                    <Input
                                        minLength={4}
                                        id="editName"
                                        name="name"
                                        value={editingProduct.name}
                                        onChange={(e) =>
                                            setEditingProduct({ ...editingProduct, name: e.target.value })
                                        }
                                        placeholder="Название"
                                        className="w-full border-indigo-600"
                                    />

                                    <Label htmlFor="editDescription" className="block text-sm font-medium text-gray-700">
                                        Описание
                                    </Label>
                                    <Input
                                        id="editDescription"
                                        name="description"
                                        value={editingProduct.description}
                                        onChange={(e) =>
                                            setEditingProduct({
                                                ...editingProduct,
                                                description: e.target.value,
                                            })
                                        }
                                        placeholder="Описание"
                                        className="w-full border-indigo-600"
                                    />

                                    <Label htmlFor="editBrand" className="block text-sm font-medium text-gray-700">
                                        Бренд
                                    </Label>
                                    <Select
                                        required
                                        value={editingProduct.brand_id?.toString()}
                                        onValueChange={(value) =>
                                            setEditingProduct({ ...editingProduct, brand_id: parseInt(value) })
                                        }
                                    >
                                        <SelectTrigger className="w-full border-indigo-600" id="editBrand">
                                            <SelectValue placeholder="Выберите бренд" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {brands.map((brand) => (
                                                <SelectItem key={brand.id} value={brand.id.toString()}>
                                                    {brand.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>

                                    <Label htmlFor="editPrice" className="block text-sm font-medium text-gray-700">
                                        Цена
                                    </Label>
                                    <Input
                                        id="editPrice"
                                        name="price"
                                        value={editingProduct.price}
                                        onChange={(e) =>
                                            setEditingProduct({ ...editingProduct, price: e.target.value })
                                        }
                                        placeholder="Цена"
                                        className="w-full border-indigo-600"
                                    />

                                    <Label htmlFor="editImage" className="block text-sm font-medium text-gray-700">
                                        Изображение
                                    </Label>
                                    <Input
                                        id="editImage"
                                        name="image"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file && editingProduct) {
                                                setEditingProduct({ ...editingProduct, image: file });
                                            }
                                        }}
                                        className="w-full"
                                    />
                                    <Button
                                        type="submit"
                                        className="w-full cursor-pointer bg-indigo-600 text-white transition duration-300 hover:scale-95 hover:bg-white hover:text-gray-900 shadow-indigo-600 shadow-none hover:shadow-xl"
                                    >
                                        Сохранить изменения
                                    </Button>
                                </form>
                            </DialogContent>
                        </Dialog>
                    )}
                    <Dialog open={isOrderDialogOpen} onOpenChange={(open) => {
                        setIsOrderDialogOpen(open);
                        if (!open) {
                            setEmail('');
                            setIsAgreementChecked(false);
                            setSelectedProduct(null);
                        }
                    }}>
                        <DialogContent className="max-h-11/12 overflow-auto shadow-green-600 shadow-2xl p-0">
                            <img
                                title={selectedProduct?.name}
                                onClick={() => setSelectedProduct(selectedProduct)}
                                src={`/image/${selectedProduct?.image}`}
                                alt={selectedProduct?.name}
                                className="max-h-150 w-full object-cover rounded-t-xl"
                            />
                            <div className="space-y-4 break-all whitespace-pre-wrap pb-3 mx-5 text-center">
                                <p className="text-center font-semibold">{selectedProduct?.name}</p>
                                <Description>Введите свою почту, чтобы мы смогли отправить вам<br></br> приглашение на покупку</Description>
                                <Label htmlFor="email">Почта</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Введите ваш email"
                                />

                                <div className="flex items-center text-justify space-x-3">
                                    <Checkbox
                                        id="agreement"
                                        checked={isAgreementChecked}
                                        onCheckedChange={(checked) => setIsAgreementChecked(checked === true)}
                                        className="accent-indigo-600"
                                    />
                                    <Label htmlFor="agreement" className="text-sm text-gray-700">
                                        Я соглашаюсь с{" "}
                                        <span
                                            className="text-gray-900 cursor-pointer hover:text-indigo-600 duration-300 transition underline"
                                            onClick={() => setIsPrivacyDialogOpen(true)}
                                        >
                                            обработкой персональных данных
                                        </span>
                                    </Label>

                                </div>
                                <Dialog open={isPrivacyDialogOpen} onOpenChange={setIsPrivacyDialogOpen}>
                                    <DialogContent className="max-h-11/12 overflow-auto p-6 max-w-md text-sm">
                                        <h2 className="text-2xl font-extrabold mb-4">Обработка персональных данных</h2>
                                        <p className="text-lg font-semibold mb-4">
                                            Мы собираем только ваш email исключительно для отправки приглашения на покупку.
                                            Ваши данные не передаются третьим лицам и используются строго по назначению. <br />В соответствии с положениями Федерального закона «О персональных данных» от 27.07.2006 N 152-ФЗ
                                        </p>
                                        <div className="mt-4 text-right">
                                            <Button className="w-full cursor-pointer bg-indigo-600 text-white transition duration-300 hover:scale-95 hover:bg-white hover:text-gray-900 shadow-indigo-600 shadow-none hover:shadow-xl" onClick={() => setIsPrivacyDialogOpen(false)}>Понятно</Button>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                                {loading ?
                                    <Button disabled
                                        className="w-full bg-green-600 text-white hover:bg-white hover:text-gray-900 shadow-green-600 hover:shadow-xl cursor-pointer hover:scale-95 transition duration-300"
                                    >
                                        <Loader2 className="animate-spin transition duration-500" /> Отправить
                                    </Button>
                                    : <Button
                                        className="w-full bg-green-600 text-white hover:bg-white hover:text-gray-900 shadow-green-600 hover:shadow-xl cursor-pointer hover:scale-95 transition duration-300"
                                        onClick={() => {
                                            if (selectedProduct && isAgreementChecked) {
                                                sendEmail(selectedProduct.id, email);
                                            }
                                            else {
                                                toast.error(`Ошибка отправки приглашения!`, {
                                                    description: `Необходимо согласиться с обрабткой персональных данных`,
                                                });
                                            }
                                        }}
                                    >
                                        Отправить
                                    </Button>}


                            </div>
                        </DialogContent>
                    </Dialog>
                </div>
            </AppLayout >
            <AppFooter />
        </>
    );
}
