'use client';
import React, { useState } from 'react';
import { Table, Form, Input, Button } from 'antd';

const dataSource = [
  {
    key: '1',
    name: 'John Doe',
    age: 32,
    address: '123 Main St',
  },
  {
    key: '2',
    name: 'Jane Smith',
    age: 28,
    address: '456 Maple Ave',
  }
]

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  }
]

const Home = () => {
  const [tableData, setTableData] = useState(dataSource);
  const [tableColumns, setTableColumns] = useState(columns);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    console.log('selectedRowKeys changed: ', newSelectedRowKeys);
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  return (
    <>
      <div>User Table</div>
      <Table dataSource={tableData} columns={tableColumns} rowSelection={rowSelection}/>
    
    </>
  )

}



export default Home;