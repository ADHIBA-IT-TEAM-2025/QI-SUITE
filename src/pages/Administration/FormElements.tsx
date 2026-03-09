import PageBreadcrumb from "../../components/common/PageBreadCrumb.tsx";
import PageMeta from "../../components/common/PageMeta";
import ComponentCard from "../../components/common/ComponentCard";
import Label from "../../components/form/Label.tsx";
import Input from "../../components/form/input/InputField";
import DatePicker from "../../components/form/date-picker.tsx";
import { useDropzone } from "react-dropzone";
import Button from "../../components/ui/button/Button.tsx";

export default function FormElements() {
  return (
    <div>
      <PageMeta title="Add Company | Qi Suite" description="Create new company" />
      <PageBreadcrumb
        pageTitle="Add Company"
        items={[
          { label: "Companies", path: "/companies" },
          { label: "Add Company" }
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-1">

        {/* Add Company Form */}
        <DefaultInputs />

      </div>
    </div>
  );
}

function DefaultInputs() {

  return (
    <ComponentCard title="Company Details">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Company UID */}
        <div>
          <Label htmlFor="inputOne">Company UID<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputOne" placeholder="Company UID" />
        </div>

        {/* Date of Registration */}
        <div>
          <Label htmlFor="date-picker">
            Date of Registration <span className="text-red-500">*</span>
          </Label>

          <DatePicker
            id="date-picker"
            placeholder="Select a date"
            onChange={(dates, currentDateString) => {
              console.log({ dates, currentDateString });
            }}
          />
        </div>

        {/* Company Name */}
        <div>
          <Label htmlFor="inputTwo">Company Name<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputTwo" placeholder="Company Name" />
        </div>

        {/* Company Brand (optional) */}
        {/* <div>
          <Label htmlFor="inputThree">Company Brand (optional)</Label>
          <Input type="text" id="inputThree" placeholder="Company Brand (optional)" />
        </div> */}

        {/* Address */}
        <div>
          <Label htmlFor="inputFour">Address<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputFour" placeholder="Address" />
        </div>

        {/* City */}
        <div>
          <Label htmlFor="inputFive">City<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputFive" placeholder="City" />
        </div>

        {/* State */}
        <div>
          <Label htmlFor="inputSix">State<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputSix" placeholder="State" />
        </div>

        {/* Country */}
        <div>
          <Label htmlFor="inputSeven">Country<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputSeven" placeholder="Country" />
        </div>

        {/* Postal Pincode */}
        <div>
          <Label htmlFor="inputEight">Postal Pincode<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputEight" placeholder="Postal Pincode" />
        </div>

        {/* CIN / TAX Id # / GSTIN */}
        <div>
          <Label htmlFor="inputNine">CIN / TAX Id # / GSTIN<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputNine" placeholder="CIN / TAX Id # / GSTIN" />
        </div>

        {/* Business owner Name */}
        <div>
          <Label htmlFor="inputTen">Business owner Name<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputTen" placeholder="Business owner Name" />
        </div>

        {/* Business owner Contact E-mail ID */}
        <div>
          <Label htmlFor="inputEleven">Business E-mail ID<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputEleven" placeholder="Business owner Contact E-mail ID" />
        </div>

        {/* Business owner Contact number */}
        <div>
          <Label htmlFor="inputTwelve">Business Phone number<span className="text-red-500"> * </span></Label>
          <Input type="text" id="inputTwelve" placeholder="Business owner Contact number" />
        </div>

        {/* Company Logo Upload */}
        <div className="md:col-span-2 lg:col-span-2">
          <Label>Company Logo<span className="text-red-500"> * </span></Label>
          <DropzoneComponent />
        </div>

        <div className="flex justify-center md:col-span-2 lg:col-span-4">
          <Button variant="primary" className="px-12 py-3">
            Save Details
          </Button>
        </div>

      </div>

    </ComponentCard>
  );
}

const DropzoneComponent: React.FC = () => {
  const onDrop = (acceptedFiles: File[]) => {
    console.log("Files dropped:", acceptedFiles);
    // Handle file uploads here
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [],
      "image/jpeg": [],
      "image/webp": [],
      "image/svg+xml": [],
    },
  });
  return (
    <div className="transition border border-[#638140] border-dashed cursor-pointer dark:border-[#638140] dark:border-gray-700 rounded-xl border-[#638140]">
      <form
        {...getRootProps()}
        className={`dropzone rounded-xl   border-dashed border-gray-300 p-7 lg:p-5
        ${isDragActive
            ? "border-brand-500 bg-gray-100 dark:bg-gray-800"
            : "border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-900"
          }
      `}
        id="demo-upload"
      >
        {/* Hidden Input */}
        <input {...getInputProps()} />

        <div className="dz-message flex flex-col items-center m-0!">
          {/* Icon Container */}
          <div className=" flex justify-center">
            <div className="flex h-[35px] w-[45px] items-center justify-center rounded-full bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-400 mb-2">
              <svg
                className="fill-current"
                width="20"
                height="20"
                viewBox="0 0 29 28"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M14.5019 3.91699C14.2852 3.91699 14.0899 4.00891 13.953 4.15589L8.57363 9.53186C8.28065 9.82466 8.2805 10.2995 8.5733 10.5925C8.8661 10.8855 9.34097 10.8857 9.63396 10.5929L13.7519 6.47752V18.667C13.7519 19.0812 14.0877 19.417 14.5019 19.417C14.9161 19.417 15.2519 19.0812 15.2519 18.667V6.48234L19.3653 10.5929C19.6583 10.8857 20.1332 10.8855 20.426 10.5925C20.7188 10.2995 20.7186 9.82463 20.4256 9.53184L15.0838 4.19378C14.9463 4.02488 14.7367 3.91699 14.5019 3.91699ZM5.91626 18.667C5.91626 18.2528 5.58047 17.917 5.16626 17.917C4.75205 17.917 4.41626 18.2528 4.41626 18.667V21.8337C4.41626 23.0763 5.42362 24.0837 6.66626 24.0837H22.3339C23.5766 24.0837 24.5839 23.0763 24.5839 21.8337V18.667C24.5839 18.2528 24.2482 17.917 23.8339 17.917C23.4197 17.917 23.0839 18.2528 23.0839 18.667V21.8337C23.0839 22.2479 22.7482 22.5837 22.3339 22.5837H6.66626C6.25205 22.5837 5.91626 22.2479 5.91626 21.8337V18.667Z"
                />
              </svg>
            </div>
          </div>

          {/* Text Content */}
          <h4 className="mb-2 font-semibold text-gray-800 text-theme-xl dark:text-white/90 text-[16px]">
            {isDragActive ? "Drop Files Here" : "Drag & Drop Files Here"}
          </h4>

          <span className="text-center mb-4 block w-full max-w-[240px] text-sm text-gray-700 dark:text-gray-400 text-[12px]">
            Drag and drop your PNG, JPG, WebP, SVG images here or browse
          </span>

          <span className="font-medium underline text-theme-sm text-[#304d2a] text-[12px]">
            Browse File
          </span>
        </div>
      </form>
    </div>
  );
};
