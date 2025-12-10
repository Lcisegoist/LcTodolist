import { useTodoStore } from "@/store/zustandstore";
import { useTodoContext } from "@/store/UseContext";
import { useMemo, useState } from "react";
import type { Key } from "react";
import {
  addTodo as addTodoAction,
  removeTodo as removeTodoAction,
  toggleTodo as toggleTodoAction,
  updateTodo as updateTodoAction,
  clearCompleted as clearCompletedAction,
} from "@/store/reduxSlice";
import { ProList } from "@ant-design/pro-components";
import { Card, Button, Typography, message, Input, Space, Avatar } from "antd";
import { EyeOutlined, PlusOutlined } from "@ant-design/icons";
import type { TodoItem } from "@/type";
import type { RootState } from "@/store";
import { useAppDispatch, useAppSelector } from "@/store/hook";

type Method = "zustand" | "context" | "redux";
const { Text, Title } = Typography;

export default function Listpage() {
  const [method, setMethod] = useState<Method>("zustand");
  const [editTitle, setEditTitle] = useState<string>("");
  const [editDesc, setEditDesc] = useState<string>("");

  const dispatch = useAppDispatch();
  const todoZustandStore = useTodoStore();
  const todoContext = useTodoContext();
  const todoReduxStatus = useAppSelector((state: RootState) => state.todos);
  const todoRedux = {
    todos: todoReduxStatus.todos,
    addTodo: (title: string, desc: string) =>
      dispatch(addTodoAction({ title, desc })),
    removeTodo: (id: string) => dispatch(removeTodoAction(id)),
    toggleTodo: (id: string) => dispatch(toggleTodoAction(id)),
    updateTodo: (id: string, title: string) => {
      const existing = todoReduxStatus.todos.find((t) => t.id === id);
      if (!existing) return;
      dispatch(
        updateTodoAction({
          ...existing,
          title,
        })
      );
    },
    clearCompleted: () => dispatch(clearCompletedAction()),
  };
  const getStore = () => {
    switch (method) {
      case "zustand":
        return todoZustandStore;
      case "context":
        return todoContext;
      case "redux":
        return todoRedux;
    }
    return todoZustandStore;
  };

  //prolist定义
  type DataItem = (typeof todos)[number];

  const { todos, addTodo, removeTodo, toggleTodo, updateTodo, clearCompleted } =
    getStore();
  const completedKeys = useMemo(
    () => todos.filter((todo) => todo.completed).map((todo) => todo.id as Key),
    [todos]
  );
  const [editableKeys, setEditableKeys] = useState<Key[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>(completedKeys);
  const [searchValue, setSearchValue] = useState<string>("");

  const handleShowAllTodos = () => {
    setSearchValue("");
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: Key[]) => {
      console.log(keys);
      setSelectedRowKeys(keys);
    },
    onSelect: (record: DataItem, selected: boolean) => {
      // 在这里写自定义逻辑，例如：立即切换完成状态
      console.log("toggle one", record.id, selected);
      // 示例：选中时标记完成，取消时还原
      if (selected && record.completed === false) toggleTodo(record.id!);
      if (!selected && record.completed === true) toggleTodo(record.id!);
    },
  };
  return (
    <div className="flex flex-col items-center justify-start  h-screen">
      <Title level={2}>Todo List</Title>
      <Card>
        <Space className="w-[100%] mb-6">
          <Button type="primary" onClick={() => setMethod("zustand")}>
            Zustand
          </Button>
          <Button type="primary" onClick={() => setMethod("context")}>
            Context
          </Button>
          <Button type="primary" onClick={() => setMethod("redux")}>
            Redux
          </Button>
        </Space>
        <Space className="flex w-[100%] mb-3 justify-between">
          <div className="flex gap-3 items-center">
            <div className="mr-4">
              <Input.Search
                placeholder="输入新建或查找的任务名"
                onChange={(e) => setEditTitle(e.target.value)}
                onSearch={(value) => setSearchValue(value)}
              />
              <Input.TextArea
                className="mt-4"
                placeholder="输入任务详情"
                allowClear
                onChange={(e) => setEditDesc(e.target.value)}
              ></Input.TextArea>
            </div>

            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                addTodo(editTitle, editDesc);
                setEditTitle("");
                message.success("添加成功");
              }}
            >
              添加
            </Button>
            <Button
              icon={<EyeOutlined />}
              onClick={() => {
                handleShowAllTodos();
              }}
              className="dark:!bg-dark-btn "
            >
              显示全部任务
            </Button>
          </div>

          <div className="flex gap-2 items-center">
            <Text>
              已完成{todos.filter((todo: TodoItem) => todo.completed).length} /
              总计{todos.length}
            </Text>
            <Button
              disabled={
                todos.filter((todo: TodoItem) => todo.completed).length === 0
              }
              onClick={() => {
                clearCompleted();
                setSelectedRowKeys([]);
              }}
            >
              清空已完成
            </Button>
          </div>
        </Space>
      </Card>

      <ProList<DataItem>
        headerTitle="任务列表"
        dataSource={todos.filter((todo: TodoItem) =>
          todo.title.includes(searchValue)
        )}
        className="w-[96%] border-gray rounded-md border-1 mt-4"
        rowKey="id"
        rowSelection={rowSelection}
        // 自定义或关闭选择提示区域
        tableAlertRender={({ selectedRowKeys }) => (
          <div className="flex justify-between items-center gap-3 text-sm font-bold">
            <span>已完成 {selectedRowKeys.length} 项</span>
          </div>
        )}
        tableAlertOptionRender={false}
        editable={{
          editableKeys,
          onChange: setEditableKeys,
          onSave: async (_key, record) => {
            updateTodo(record.id!, record.title, record.desc);
            message.success("更新成功");
          },
        }}
        metas={{
          title: {
            dataIndex: "title",
            render: (text, row) => {
              const isSelected = selectedRowKeys.includes(row.id!);
              return (
                <span
                  className={isSelected ? "text-gray-400 line-through" : ""}
                >
                  {text}
                </span>
              );
            },
          },
          avatar: {
            // 不改动数据结构，直接固定渲染指定头像
            render: () => (
              <Avatar src="https://gw.alipayobjects.com/zos/antfincdn/efFD%24IOql2/weixintupian_20170331104822.jpg" />
            ),
            editable: false,
          },
          description: {
            dataIndex: "desc",
            render: (text) => <div className="text-left mt-2">{text}</div>,
          },
          subTitle: {
            editable: false,
            render: (_, row: TodoItem) => {
              if (row.updatedAt) {
                const time = new Date(row.updatedAt).toLocaleString();
                return <span>编辑于: {time}</span>;
              }
              if (row.createdAt) {
                const time = new Date(row.createdAt).toLocaleString();
                return <span>{time}</span>;
              }
              return null;
            },
          },
          actions: {
            render: (_text, row, _index, action) => [
              <a
                key="edit"
                onClick={() => {
                  // 触发编辑模式
                  action?.startEditable?.(row.id!);
                }}
              >
                编辑
              </a>,
              <a
                key="delete"
                style={{ color: "red" }}
                onClick={() => {
                  removeTodo(row.id!);
                  message.success("删除成功");
                }}
              >
                删除
              </a>,
            ],
          },
        }}
      ></ProList>
    </div>
  );
}
