import { Banner, ContactList } from "@/shared";

export const BannerContacts = () => {
  return (
    <section>
      <Banner imgUrl={"/shop.jpg"}>
        <h3 className="uppercase text-3xl sm:text-4xl font-bold leading-none text-indigo-50">
          We are always ready to help you!
        </h3>
        <div className="flex flex-col gap-3 mt-5">
          <ContactList />
        </div>
      </Banner>
    </section>
  );
};
