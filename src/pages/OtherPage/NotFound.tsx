import GridShape from "../../components/common/GridShape";
import PageMeta from "../../components/common/PageMeta";

export default function NotFound() {
  return (
    <>
      <PageMeta
        title="Page Not Found | Qi Suite"
        description="The requested page could not be found."
      />
      <div className="relative flex flex-col items-center justify-center min-h-full p-6 overflow-hidden z-1">
        <GridShape />
        <div className="mx-auto w-full max-w-[242px] pt-48 text-center sm:max-w-[472px]">
          {/* <h1 className="mb-6 font-bold text-[#304d2a] text-title-md xl:text-title-2xl">
            Page Not Found
          </h1> */}

          <img src="/images/error/404.svg" alt="404" />

          <p className="mt-8 mb-6 text-base text-gray-600 sm:text-lg">
            The page you’re looking for isn’t available right now.
            <br />
            Our team is already working on it. We’ll have you back on track shortly.
          </p>

        </div>

        <p className="absolute text-sm text-center  px-12 text-gray-500 -translate-x-1/2 bottom-1 left-1/2">
          &copy; {new Date().getFullYear()} Qi Suite
        </p>
      </div>
    </>
  );
}

