import ServicesDropdownClient from "../layouts/client/NavbarClient/MobileServiceDropDownClient";

interface ServicesDropdownProps {
  currentPath?: string;
}

const ServicesDropdown = (props: ServicesDropdownProps) => {
  return <ServicesDropdownClient {...props} />;
};

export default ServicesDropdown;