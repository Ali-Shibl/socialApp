import React, { useContext, useState } from "react";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
    NavbarMenuToggle,
  NavbarItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,

  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  NavbarMenuItem,
  NavbarMenu,
} from "@heroui/react";
import { NavLink ,Link, useNavigate } from "react-router-dom";
import {tokenContext} from '../../Context/TokenContext'


export default function NavApp() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure()

  const [isMenuOpen, setIsMenuOpen] = useState(false);

const menuItems = [
  { label: "Home", path: "/" },
];

  const handleMenuClick = () => {
    setIsMenuOpen(false); // تقفل المينيو
  };


  let {token , userData , setToken}=useContext(tokenContext)

let navigate=useNavigate()

  function logoutUser() {
    setToken(null)
    localStorage.removeItem('token')
    navigate('/Auth')

  }

  console.log(userData)

  return (
    <Navbar isBordered  className="mb-3"   isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuOpen}>
      <NavbarContent className="sm:hidden" justify="start">
        <NavbarMenuToggle aria-label={isMenuOpen ? "Close menu" : "Open menu"} />
      </NavbarContent>
      
      <NavbarBrand>
        <p className="font-bold text-3xl text-cyan-700">socialMedia</p>
      </NavbarBrand>

      <NavbarContent as="div" justify="center"> 
        <NavLink color="foreground" className={'px-4 py-2 hidden sm:flex'} to="/" size="lg">
            Home
        </NavLink>
</NavbarContent>

      <NavbarContent as="div" justify="end">
                 
        <Dropdown placement="bottom-end">
          
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="primary"
              name={userData?.name}
              size="sm"
              src={userData?.photo}
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profileDate" className="h-14 gap-2">
              <p className="font-semibold">Signed in as <span className="text-cyan-950 font-bold">{userData?.name}</span> </p>
              <p className="font-semibold text-blue-900">{userData?.email}</p>
            </DropdownItem>
              {/* Profile link */}
  <DropdownItem key="profile">
    <Link to="/profile" className="w-full block">
      Profile
    </Link>
  </DropdownItem>

  <DropdownItem key="logout" color="danger" onPress={onOpen}>
  Log Out
</DropdownItem>


          </DropdownMenu>
        </Dropdown>


        <Modal isOpen={isOpen} onOpenChange={onOpenChange} backdrop="blur">
  <ModalContent>
    {(onClose) => (
      <>
        <ModalHeader>Confirm Logout</ModalHeader>
        <ModalBody>
          <p>Are you sure you want to log out?</p>
        </ModalBody>
        <ModalFooter>
          <Button variant="light" onPress={onClose}>
            Cancel
          </Button>
          <Button
            color="danger"
            onPress={() => {
              onClose()
              logoutUser()
            }}
          >
            Log Out
          </Button>
        </ModalFooter>
      </>
    )}
  </ModalContent>
</Modal>

      </NavbarContent>

      
      <NavbarMenu className="text-center py-5 ">
        
   {menuItems.map(({ label, path }) => (
          <NavbarMenuItem key={path} >
            <NavLink
              className="w-full text-lg px-4 py-2 "
              to={path}
              onClick={handleMenuClick} // هنا بتقفل المينيو
            >
              {label}
            </NavLink>
          </NavbarMenuItem>
        ))}

      </NavbarMenu>
    </Navbar>
  );
}
