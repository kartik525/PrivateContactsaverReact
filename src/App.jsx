import { Button, Form, Input, message, Modal } from 'antd'
import { Eye } from 'lucide-react'
import React from 'react'
import { useContact } from './zustand/useContact'
import { nanoid } from 'nanoid'
// import './App.css'

const App = () => {
  const [passwordOpen, setPasswordOpen] = React.useState(false)
  const [contactModal, setContactModal] = React.useState(false)
  const { contacts, setContact } = useContact()
  const [form] = Form.useForm()
  const [selected, setSelected] = React.useState({})
  const handleUnlock = (val) => {
    console.log(val);
    console.log(selected);
    if (val.password === selected.password) {
      message.success('success', 200)
      setPasswordOpen(false)
      let element = document.getElementById(selected.id)
      element.innerHTML = atob(selected.mobile)
      form.resetFields()
    }
    else {
      message.error('error', 200)
      setPasswordOpen(false)
    }

  }
  const handleSaveContact = (val) => {
    console.log(val);
    val.mobile = btoa(val.mobile)
    val.Password = btoa(val.Password)
    val.id = nanoid()

    setContact(val)
    handleClose()
  }
  const handleClose = () => {
    setContactModal(false)
    form.resetFields()
  }
  const handleSelected = (contact) => {
    return () => {
      setPasswordOpen(true)
      setSelected(contact)
    }
  }

  return (
    <div className=' animate__animated animate__fadeIn bg-gradient-to-r  from-slate-900 via-slate-500 to-slate-900  min-h-screen py-12'>
      <div className=' w-9/12 mx-auto bg-white py-12 rounded-xl  p-12'>
        <div className=' flex items-center justify-between'>
          <h1 className=' font-bold text-2xl text-black text-center'>Private Contacts</h1>
          <Button size='large' type='primary' onClick={() => setContactModal(true)}>Add Contact</Button>
        </div>

        <table className=' w-full mt-8'>
          <thead>
            <tr className='bg-rose-500 text-white text-left'>
              <th className='pl-4 py-3'>SN</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact, index) => (
              <tr className='text-left'>
                <th className='pl-4 py-3'>{index + 1}</th>
                <th>{contact.name}</th>
                <th id={contact.id}>{(contact.mobile)}</th>
                <th><Eye className=' hover:scale-125 duration-300' onClick={handleSelected(contact)} /></th>
              </tr>
            ))}

          </tbody>


        </table>
        <Modal open={passwordOpen} footer={null} title="Unlock Contacts" onCancel={() => setPasswordOpen(false)}>
          <Form layout='vertical' onFinish={handleUnlock} form={form}>
            <Form.Item label="Enter Contact Password" name={"password"} rules={[{ required: true }]} >
              <Input.Password size='large' />
            </Form.Item>
            <Form.Item>
              <Button size='large' htmlType='submit' type='primary'>
                Unlock
              </Button>
            </Form.Item>
          </Form>
        </Modal>
        <Modal open={contactModal} footer={null} title="Add Contact" onCancel={handleClose}>
          <Form layout='vertical' onFinish={handleSaveContact} form={form}>
            <Form.Item label="Enter Persons Name" name={"name"} rules={[{ required: true }]} >
              <Input size='large' />
            </Form.Item>
            <Form.Item label="Enter Contact details" name={"mobile"} rules={[{ required: true }]} >
              <Input size='large' />
            </Form.Item>
            <Form.Item label="Enter Contact Password" name={"password"} rules={[{ required: true }]} >
              <Input.Password size='large' />
            </Form.Item>
            <Form.Item>
              <Button size='large' htmlType='submit' type='primary'>
                Save
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </div>

  )
}

export default App