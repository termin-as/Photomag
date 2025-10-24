import AppLogo from "./app-logo";
export function AppFooter() {


    return (

        <footer className="bg-white shadow-sm dark:bg-gray-900 mt-5">
            <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
                <div className="sm:flex sm:items-center sm:justify-between">
                    <a href={route('indexPage')} className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
                        <AppLogo />
                    </a>
                    <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400 gap-10">
                        <li>
                            Контакт с нами<br /> +7 (3812) 38‒45‒34
                        </li>
                        <li>
                            9:00 - 18:00 понедельник-суббота<br />
                            10:00 - 18:00 воскресенье
                        </li>
                        <li>
                            Наш адрес<br /> г. Омск, ул. Гусарова, 33, к. 5
                        </li>
                    </ul>
                </div>
                <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
                <span className="block text-sm text-gray-500 sm:text-center dark:text-gray-400">© 2025 ФотоМаг. Все права защищены.</span>
            </div>
        </footer>

    );

}
